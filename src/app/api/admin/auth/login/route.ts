import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signAdminToken, setAdminSessionCookie } from "@/lib/auth";
import { sendOtpEmail } from "@/lib/mailer";
import { checkLockout, recordFailedAttempt, resetLockout } from "@/lib/auth-lockout";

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

    // Determine client identifier for brute-force protection
    const forwarded = req.headers.get("x-forwarded-for");
    const clientIp = forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") || "127.0.0.1";
    const lockoutKey = `${clientIp}:${normalizedEmail}`;

    // 1. Check if user/IP is currently locked out (15-min cooldown after 5 failed attempts)
    const lockoutStatus = checkLockout(lockoutKey);
    if (lockoutStatus.isLocked) {
      const minutes = Math.floor(lockoutStatus.remainingSeconds / 60);
      const seconds = lockoutStatus.remainingSeconds % 60;
      return NextResponse.json(
        {
          error: `Security Lockout: 5 consecutive failed login attempts. Please wait ${minutes}m ${seconds}s before trying again.`,
          locked: true,
          remainingSeconds: lockoutStatus.remainingSeconds,
        },
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    // 2. Query Administrator from Neon Database
    let admin: any = null;
    try {
      admin = await prisma.adminUser.findUnique({
        where: { email: normalizedEmail },
      });
    } catch (dbErr: any) {
      console.warn("Database query notice during admin login:", dbErr?.message);
    }

    // If user does not exist in Database
    if (!admin) {
      const attemptInfo = recordFailedAttempt(lockoutKey);
      if (attemptInfo.isLocked) {
        return NextResponse.json(
          {
            error: "Security Lockout: 5 consecutive failed attempts. Your account has been temporarily locked for 15 minutes.",
            locked: true,
            remainingSeconds: attemptInfo.remainingSeconds,
          },
          {
            status: 429,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store, no-cache, must-revalidate",
            },
          }
        );
      }

      return NextResponse.json(
        {
          error: `Invalid credentials. ${attemptInfo.remainingAttempts} attempts remaining before a 15-minute lockout.`,
          remainingAttempts: attemptInfo.remainingAttempts,
        },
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

      if (!isPasswordValid) {
        const attemptInfo = recordFailedAttempt(lockoutKey);
        if (attemptInfo.isLocked) {
          return NextResponse.json(
            {
              error: "Security Lockout: 5 consecutive failed attempts. Your account has been temporarily locked for 15 minutes.",
              locked: true,
              remainingSeconds: attemptInfo.remainingSeconds,
            },
            {
              status: 429,
              headers: {
                "Content-Type": "application/json",
                "Cache-Control": "no-store, no-cache, must-revalidate",
              },
            }
          );
        }

        return NextResponse.json(
          {
            error: `Invalid credentials. ${attemptInfo.remainingAttempts} attempts remaining before a 15-minute lockout.`,
            remainingAttempts: attemptInfo.remainingAttempts,
          },
          {
            status: 401,
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store, no-cache, must-revalidate",
            },
          }
        );
      }

      // Password is valid -> reset failure counter
      resetLockout(lockoutKey);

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

    // Reset lockout upon complete verification
    resetLockout(lockoutKey);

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
