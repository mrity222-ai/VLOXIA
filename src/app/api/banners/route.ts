import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const FALLBACK_BANNERS = [
  {
    id: "slide-1",
    badge: "30%",
    title: "Timeless Clean Energy,\nConscious Choices.",
    subtitle: "Sustainably designed, high-efficiency solar, EV charging, and storage solutions built to stand the test of time.",
    ctaText: "Shop Now",
    ctaLink: "#catalog-grid",
    imageUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
    sortOrder: 1,
    isActive: true,
  },
  {
    id: "slide-2",
    badge: "BEST",
    title: "Next-Gen EV Fast Charging,\nEngineered for High Uptime.",
    subtitle: "Commercial AC Wallboxes & DC Ultra-fast corridors with cloud CMS telemetry, RFID access, and dynamic load balancing.",
    ctaText: "Explore Fast Chargers",
    ctaLink: "#catalog-grid",
    imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1600&q=80",
    sortOrder: 2,
    isActive: true,
  },
  {
    id: "slide-3",
    badge: "NEW",
    title: "Automotive-Grade Lithium Storage,\nZero-Maintenance Reliability.",
    subtitle: "6,000+ cycle LiFePO4 battery packs with intelligent BMS balancing, wall-mounted form factor, and smart hybrid inverters.",
    ctaText: "Explore Energy Storage",
    ctaLink: "#catalog-grid",
    imageUrl: "https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=1600&q=80",
    sortOrder: 3,
    isActive: true,
  },
];

export async function GET() {
  try {
    const banners = await prisma.shopBanner.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    if (banners && banners.length > 0) {
      return NextResponse.json({ banners });
    }
    return NextResponse.json({ banners: FALLBACK_BANNERS });
  } catch (error: any) {
    console.error("Database connection issue in /api/banners, returning fallbacks:", error.message);
    return NextResponse.json({ banners: FALLBACK_BANNERS });
  }
}
