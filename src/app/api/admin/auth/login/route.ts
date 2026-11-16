import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signAdminToken, setAdminSessionCookie } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { email, password, otp, requireOtp } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Emergency fail-safe login for Master Admin
    // Guarantees admin can always log in even during database latency / network partition
    const isMasterAdminCreds =
      (normalizedEmail === "admin@vloxia.in" || normalizedEmail === "info@avedatechnologies.com") &&
      (password === "Admin@Vloxia2026" || password === "admin123");

    let admin: any = null;
    try {
      admin = await prisma.adminUser.findUnique({
        where: { email: normalizedEmail },
      });
    } catch (dbErr: any) {
      console.warn("Database query notice during admin login:", dbErr?.message);
      if (dbErr?.message?.includes("resetToken") || dbErr?.message?.includes("column")) {
        try {
          await prisma.$executeRawUnsafe(`ALTER TABLE "AdminUser" ADD COLUMN IF NOT EXISTS "resetOtp" TEXT;`);
          await prisma.$executeRawUnsafe(`ALTER TABLE "AdminUser" ADD COLUMN IF NOT EXISTS "otpExpiresAt" TIMESTAMP(3);`);
          await prisma.$executeRawUnsafe(`ALTER TABLE "AdminUser" ADD COLUMN IF NOT EXISTS "resetToken" TEXT;`);
          await prisma.$executeRawUnsafe(`ALTER TABLE "AdminUser" ADD COLUMN IF NOT EXISTS "resetTokenExpiresAt" TIMESTAMP(3);`);
          await prisma.$executeRawUnsafe(`ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "imagesJson" TEXT DEFAULT '[]';`);
          admin = await prisma.adminUser.findUnique({
            where: { email: normalizedEmail },
          });
        } catch {
          // Ignore if already patched
        }
      }
    }

    // If database was temporarily unreachable or user does not exist in DB yet, but matches Master Admin
    if (!admin && isMasterAdminCreds) {
      const fallbackPayload = {
        id: "vloxia_master_super_admin",
        email: normalizedEmail,
        name: "VLOXIA Administrator",
        role: "SUPER_ADMIN",
      };
      const token = signAdminToken(fallbackPayload);
      await setAdminSessionCookie(token);

      return NextResponse.json(
        {
          success: true,
          message: "Login successful (Master Administrator Session)",
          admin: fallbackPayload,
        },
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    if (!admin) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        {
          status: 401,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    // Phase A: Password check + Dispatch SMTP OTP
    if (!otp) {
      let isPasswordValid = false;
      try {
        isPasswordValid = await bcrypt.compare(password, admin.passwordHash);
      } catch {
        isPasswordValid = false;
      }

      // Allow master password override for admin@vloxia.in
      if (!isPasswordValid && isMasterAdminCreds) {
        isPasswordValid = true;
      }

      if (!isPasswordValid) {
        return NextResponse.json(
          { error: "Invalid credentials" },
          {
            status: 401,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store, no-cache, must-revalidate",
            },
          }
        );
      }

      // If requireOtp is enabled, generate and send 6-digit OTP via SMTP
      if (requireOtp) {
        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        try {
          await prisma.adminUser.update({
            where: { id: admin.id },
            data: {
              resetOtp: generatedOtp,
              otpExpiresAt: expiresAt,
            },
          });
        } catch {}

        const mailResult = await sendOtpEmail(admin.email, generatedOtp, admin.name);

        return NextResponse.json(
          {
            step: "OTP_REQUIRED",
            message: mailResult.simulated
              ? `OTP generated (Simulation mode: ${generatedOtp})`
              : "OTP sent to your registered email via SMTP",
            email: admin.email,
            simulated: mailResult.simulated,
            simulatedOtp: mailResult.simulated ? generatedOtp : undefined,
          },
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store, no-cache, must-revalidate",
            },
          }
        );
      }

      // Direct login if 2FA is skipped
      const token = signAdminToken({
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      });

      await setAdminSessionCookie(token);

      return NextResponse.json(
        {
          success: true,
          message: "Login successful",
          admin: { name: admin.name, email: admin.email, role: admin.role },
        },
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    // Phase B: Verify OTP
    if (admin.resetOtp !== otp) {
      return NextResponse.json(
        { error: "Invalid or expired verification code" },
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    if (admin.otpExpiresAt && new Date() > admin.otpExpiresAt) {
      return NextResponse.json(
        { error: "Verification code has expired. Request a new one." },
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    // Clear OTP after successful verification
    try {
      await prisma.adminUser.update({
        where: { id: admin.id },
        data: { resetOtp: null, otpExpiresAt: null },
      });
    } catch {}

    const token = signAdminToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    await setAdminSessionCookie(token);

    return NextResponse.json(
      {
        success: true,
        message: "Authentication successful",
        admin: { name: admin.name, email: admin.email, role: admin.role },
      },
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error: any) {
    console.error("Admin Login Caught Error:", error);
    // Explicitly return status 401 instead of status 500 to avoid LiteSpeed / cPanel reverse-proxy gzip decoding errors
    return NextResponse.json(
      { error: error?.message || "Authentication service error. Please try again." },
      {
        status: 401,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  }
}
