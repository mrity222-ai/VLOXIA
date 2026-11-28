import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  CheckCircle2,
  FileText,
  Phone,
  MessageCircle,
  Play,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tata Power EZ Charge EV Chargers Catalogue | VLOXIA Systems",
  description:
    "Explore official Tata Power EZ Charge AC smart chargers and DC ultra-fast commercial chargers (3.3 kW, 7.4 kW, 30 kW, 60 kW). Turnkey execution, OEM warranty & pan-India NOC support by VLOXIA Systems.",
};

interface ChargerCardData {
  id: string;
  kw: string;
  name: string;
  model?: string;
  badge: string;
  useCase: string;
  image: string;
  specs: { label: string; value: string }[];
  shopSlug: string;
}

const CHARGERS: ChargerCardData[] = [
  {
    id: "3-3kw",
    kw: "3.3 kW",
    name: "AC Smart Wallbox Charger",
    model: "Tata Power EZ Charge 3.3 kW",
    badge: "Villas & Builder Floors",
    useCase: "Best for: Villas, builder units, individual residences & private offices",
    image: "/chargers/tata-ez-3-3kw-ac.png",
    specs: [
      { label: "Input Power", value: "230V, 1-Phase AC (16A)" },
      { label: "Output Power", value: "3.3 kW / 16A" },
      { label: "Connector", value: "3-Pin Socket / Type 2" },
      { label: "Mount & Weight", value: "Wall Mount · 2 kg" },
      { label: "Protection", value: "IP54 Weatherproof" },
      { label: "Auth & Protocol", value: "RFID / QR · OCPP 1.6J" },
    ],
    shopSlug: "tata-ez-3-3kw-ac",
  },
  {
    id: "7-4kw",
    kw: "7.4 kW",
    name: "AC Type 2 Smart Charger",
    model: "Tata Power EZ Charge 7.4 kW",
    badge: "Most Popular · Societies",
    useCase: "Best for: Housing societies, guest parking, dealerships & offices",
    image: "/chargers/tata-ez-7-4kw-ac.png",
    specs: [
      { label: "Input Power", value: "230V, 1-Phase AC (32A)" },
      { label: "Output Power", value: "7.4 kW / 32A" },
      { label: "Connector", value: "Tethered Type 2 Gun" },
      { label: "Mount & Weight", value: "Wall / Pedestal · 12.5 kg" },
      { label: "Protection", value: "IP65 / IP54, IK10" },
      { label: "Auth & Protocol", value: "RFID / QR / OTP · OCPP 1.6J" },
    ],
    shopSlug: "tata-ez-7-4kw-ac",
  },
  {
    id: "30kw",
    kw: "30 kW",
    name: "DC Fast Charger · CCS-2",
    model: "OEV30K-1DCCS",
    badge: "Commercial Rapid DC",
    useCase: "Best for: Fleet depots, commercial hubs, cars & electric buses",
    image: "/chargers/tata-ez-30kw-dc.png",
    specs: [
      { label: "Input Power", value: "3-Phase 415V AC" },
      { label: "Output Range", value: "150–1000V DC, 100A" },
      { label: "Connector", value: "Single CCS-2 Gun" },
      { label: "Display & Backup", value: "7\" Touch · 1 Hr Backup" },
      { label: "Protection", value: "IP55, IK10 (~70 kg)" },
      { label: "Connectivity", value: "LAN / 4G-5G / Wi-Fi" },
    ],
    shopSlug: "tata-ez-30kw-dc",
  },
  {
    id: "60kw",
    kw: "60 kW",
    name: "Dual-Gun DC Charger · CCS-2",
    model: "OEV60K-2DCCS-LSC",
    badge: "Highway Corridor Grade",
    useCase: "Best for: Highways, malls, transit hubs & high-traffic fleets",
    image: "/chargers/tata-ez-60kw-dc.png",
    specs: [
      { label: "Input Power", value: "3-Phase 415V AC" },
      { label: "Output Capacity", value: "2 × 30 kW / 1 × 60 kW (200A)" },
      { label: "Feature", value: "Dynamic Load Sharing" },
      { label: "Efficiency", value: "≥ 95% Conversion" },
      { label: "Protection", value: "IP55, IK10 (~210 kg)" },
      { label: "Mount", value: "Floor Standing" },
    ],
    shopSlug: "tata-ez-60kw-dc",
  },
];

const COMPARISON_ROWS = [
  { parameter: "Power Output", c1: "3.3 kW", c2: "7.4 kW", c3: "30 kW", c4: "60 kW" },
  { parameter: "Model Reference", c1: "EZ Charge AC 3.3", c2: "EZ Charge AC 7.4", c3: "OEV30K-1DCCS", c4: "OEV60K-2DCCS-LSC" },
  { parameter: "Input Voltage", c1: "230V Single-Phase", c2: "230V Single-Phase", c3: "415V 3-Phase", c4: "415V 3-Phase" },
  { parameter: "Max Current", c1: "16A", c2: "32A", c3: "100A", c4: "200A (100A per gun)" },
  { parameter: "Connector Guns", c1: "3-Pin Socket / Type 2", c2: "Tethered Type 2 Gun", c3: "1 × CCS-2 Gun", c4: "2 × CCS-2 Guns" },
  { parameter: "Load Sharing", c1: "N/A", c2: "N/A", c3: "Single Dedicated", c4: "Dynamic (60 kW or 2×30 kW)" },
  { parameter: "Mounting Style", c1: "Wall Mount", c2: "Wall / Pedestal", c3: "Wall / Pole Pedestal", c4: "Floor Standing" },
  { parameter: "IP & IK Rating", c1: "IP54 Weatherproof", c2: "IP65 / IP54", c3: "IP55, IK10", c4: "IP55, IK10" },
  { parameter: "Authentication", c1: "RFID / QR", c2: "RFID / QR / OTP", c3: "RFID / App QR / VIN", c4: "RFID / App QR / VIN" },
  { parameter: "Connectivity", c1: "Wi-Fi / 4G", c2: "Wi-Fi (4G optional)", c3: "LAN / 3G-4G-5G / Wi-Fi", c4: "LAN / 3G-4G-5G / Wi-Fi" },
  { parameter: "Protocol", c1: "OCPP 1.6J", c2: "OCPP 1.6J", c3: "OCPP 1.6J", c4: "OCPP 1.6J" },
  { parameter: "Net Weight", c1: "2 kg", c2: "12.5 kg", c3: "~70 kg", c4: "~210 kg" },
  { parameter: "Dimensions (mm)", c1: "310 × 220 × 90", c2: "300 × 250 × 140", c3: "700 × 295 × 625", c4: "700 × 425 × 1525" },
  { parameter: "Battery Backup", c1: "N/A", c2: "N/A", c3: "1 Hour Internal Backup", c4: "Graceful Shutdown" },
  { parameter: "Best For", c1: "Villas, Home, Office", c2: "Societies, Dealerships", c3: "Cars, Buses, Fleets", c4: "Highways, Malls, Fleets" },
];

export default function EvChargersCataloguePage() {
  return (
    <div className="bg-white text-slate-900 font-sans antialiased select-none">
      {/* ── 1. HERO SECTION (MATCHING HOMEPAGE HERO EXACTLY) ── */}
      <section className="relative overflow-hidden bg-black text-white border-b border-[#082434] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-slate-300 uppercase mb-2.5 block">
              Home / TATA POWER EZ CHARGE · AUTHORISED ALLIANCE
            </span>

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold tracking-tight text-white leading-[1.14] mb-3 sm:mb-4">
              Smart EV charging for every space
            </h1>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8 max-w-2xl">
              Authorised Tata Power AC and DC ultra-fast chargers for villas, housing societies, corporate campuses, auto dealerships, highway corridors, and commercial fleet depots across India.
            </p>

            {/* Outlined CTA Buttons matching Homepage style */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#enquire"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:bg-white/5 transition-all group"
              >
                <span>GET A CUSTOM QUOTE</span>
                <span className="text-[#00F2C2] font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="/TP Charger Catalogue by VLOXIA.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 py-3 border border-slate-600 text-slate-200 text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-white transition-all group"
              >
                <FileText className="w-4 h-4 text-[#00F2C2]" />
                <span>DOWNLOAD BROCHURE</span>
                <span className="text-[#00F2C2] font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CYAN RIBBON BANNER (MATCHING HOMEPAGE CYAN RIBBON) ── */}
      <div className="w-full bg-[#00AABB] text-[#182020] py-4 sm:py-5 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 text-xs sm:text-sm font-bold tracking-tight text-[#182020]">
            <span>3.3 kW – 60 kW</span>
            <span className="opacity-40">•</span>
            <span>OCPP 1.6J Certified</span>
            <span className="opacity-40">•</span>
            <span>App + RFID + QR</span>
            <span className="opacity-40 hidden sm:inline">•</span>
            <span className="hidden sm:inline">Indoor / Outdoor Weatherproof</span>
          </div>

          <Link
            href="/shop?category=ev-charging"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 bg-[#011B20] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#02262E] transition-colors shrink-0 group"
          >
            <span>VIEW IN MARKETPLACE</span>
            <span className="text-[#00F2C2] transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* ── 3. CHARGER PRODUCTS GRID (MATCHING CHARGINGSOLUTIONSGRID) ── */}
      <section id="chargers-grid" className="bg-white text-slate-900 py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-4xl mb-10 sm:mb-12">
            <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#005952] uppercase mb-2 block">
              TATA POWER EZ CHARGE HARDWARE RANGE
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              Find the best EV charging solution
            </h2>
            <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-normal max-w-2xl">
              From ultra-compact 2 kg single-phase residential wallboxes to 60 kW dual-gun heavy-duty DC highway fast chargers with dynamic load sharing.
            </p>
          </div>

          {/* 4 Sharp Editorial Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {CHARGERS.map((charger) => (
              <div
                key={charger.id}
                className="border border-[#D9D0BE] bg-white rounded-none flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group"
              >
                {/* Product Visual Container */}
                <div className="relative w-full h-52 sm:h-64 bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-5 border-b border-[#D9D0BE]/60 overflow-hidden">
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#011B20] text-[#00F2C2] text-[10px] font-bold uppercase tracking-wider z-10">
                    {charger.badge}
                  </span>
                  <Image
                    src={charger.image}
                    alt={charger.name}
                    width={320}
                    height={320}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <div className="mb-3">
                    <div className="text-2xl sm:text-3xl font-bold text-[#005952] tracking-tight">
                      {charger.kw}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mt-0.5">
                      {charger.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {charger.useCase}
                    </p>
                  </div>

                  {/* Key Technical Specs */}
                  <ul className="space-y-1.5 mb-5 flex-1 text-xs">
                    {charger.specs.map((spec, idx) => (
                      <li
                        key={idx}
                        className="flex justify-between items-start gap-3 py-1.5 border-t border-slate-200"
                      >
                        <span className="text-slate-500 shrink-0">{spec.label}</span>
                        <span className="text-slate-900 font-semibold text-right">
                          {spec.value}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Sharp Rectangular CTAs */}
                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    <a
                      href="#enquire"
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#011B20] hover:bg-[#005952] text-white font-semibold text-xs uppercase tracking-wider transition-colors group/btn"
                    >
                      <span>GET A QUOTE</span>
                      <span className="text-[#00F2C2] transition-transform group-hover/btn:translate-x-1">→</span>
                    </a>
                    <Link
                      href={`/shop/${charger.shopSlug}`}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-4 border border-slate-300 hover:border-[#011B20] text-slate-700 hover:text-slate-900 text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <span>VIEW IN SHOP</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. TECHNICAL SPECIFICATIONS MATRIX ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mb-10">
            <span className="text-[11px] sm:text-xs font-bold text-[#005952] uppercase tracking-widest block mb-2">
              ENGINEERING BENCHMARK
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              Technical Specifications Matrix
            </h2>
            <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-normal">
              Side-by-side comparison of electrical, mechanical, and connectivity parameters across all 4 Tata Power EZ Charge models.
            </p>
          </div>

          <div className="flex items-center justify-between mb-2 md:hidden">
            <span className="text-[11px] font-semibold text-[#005952] uppercase tracking-wider">
              Swipe left/right to compare all models →
            </span>
          </div>

          <div className="overflow-x-auto border border-[#D9D0BE] bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[#011B20] text-white text-xs uppercase tracking-wider">
                  <th className="sticky left-0 z-10 bg-[#011B20] py-3.5 px-4 sm:px-5 font-bold shadow-[2px_0_6px_-2px_rgba(0,0,0,0.3)]">
                    Parameter
                  </th>
                  <th className="py-3.5 px-4 font-bold text-[#00F2C2]">3.3 kW AC Smart</th>
                  <th className="py-3.5 px-4 font-bold text-[#00F2C2]">7.4 kW AC Type 2</th>
                  <th className="py-3.5 px-4 font-bold text-[#00F2C2]">30 kW DC Fast</th>
                  <th className="py-3.5 px-4 font-bold text-[#00F2C2]">60 kW DC Dual-Gun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 text-xs sm:text-[13px]">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                  >
                    <td className={`sticky left-0 z-10 py-3 px-4 sm:px-5 font-bold text-slate-900 shadow-[2px_0_6px_-2px_rgba(0,0,0,0.08)] ${idx % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                      {row.parameter}
                    </td>
                    <td className="py-3 px-4 font-medium">{row.c1}</td>
                    <td className="py-3 px-4 font-medium">{row.c2}</td>
                    <td className="py-3 px-4 font-medium">{row.c3}</td>
                    <td className="py-3 px-4 font-medium">{row.c4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 5. DARK TEAL SECTION: NETWORK SCALE & EZ CHARGE APP (MATCHES APPDOWNLOADSECTION) ── */}
      <section className="bg-[#011B20] text-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          {/* Network Scale Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <div className="border border-[#092E36] bg-[#02262E] p-4 sm:p-6">
              <div className="text-xl sm:text-4xl font-bold text-[#00F2C2] mb-1">
                5,500+
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-white uppercase tracking-wider">
                Charging Points
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1">Across residential &amp; commercial sites</p>
            </div>
            <div className="border border-[#092E36] bg-[#02262E] p-4 sm:p-6">
              <div className="text-xl sm:text-4xl font-bold text-[#00F2C2] mb-1">
                550+
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-white uppercase tracking-wider">
                Cities Covered
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1">Metros, Tier-1, Tier-2 &amp; highways</p>
            </div>
            <div className="border border-[#092E36] bg-[#02262E] p-4 sm:p-6">
              <div className="text-xl sm:text-4xl font-bold text-[#00F2C2] mb-1">
                3,00,000+
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-white uppercase tracking-wider">
                Active EV Users
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1">Connected on EZ Charge App</p>
            </div>
            <div className="border border-[#092E36] bg-[#02262E] p-4 sm:p-6">
              <div className="text-xl sm:text-4xl font-bold text-[#00F2C2] mb-1">
                24×7
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-white uppercase tracking-wider">
                NOC &amp; Support
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-1">Dedicated VLOXIA engineering desk</p>
            </div>
          </div>

          {/* Official Tata Power EZ Charge App Banner (Matching AppDownloadSection) */}
          <div className="border border-[#092E36] bg-[#02262E] p-5 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-widest text-[#00F2C2] uppercase mb-2 block">
                DRIVER MOBILITY APP
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3">
                Power up with the <span className="text-[#00F2C2]">EZ CHARGE App</span>
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                See EV charging stations in real-time, reserve a charger, initiate sessions via app or RFID, and pay online across 5,500+ Tata Power stations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
              <a
                href="https://play.google.com/store/apps/details?id=com.tatapower.evapp&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>PLAY STORE</span>
                <span className="text-[#00F2C2] font-bold transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href="https://apps.apple.com/in/app/tata-power-ez-charge/id1496350476"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.89c.63-.78 1.06-1.85.95-2.93-.92.04-2.07.63-2.73 1.4-.58.68-1.09 1.77-.96 2.83 1.04.08 2.11-.53 2.74-1.3" />
                </svg>
                <span>APP STORE</span>
                <span className="text-[#00F2C2] font-bold transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          {/* Turnkey Execution Points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#092E36]">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Genuine OEM Pricing &amp; Warranty</h4>
                <p className="text-xs text-slate-300 mt-1">Direct authorised procurement with verified Tata Power manufacturer warranty.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Turnkey Site Execution</h4>
                <p className="text-xs text-slate-300 mt-1">Site survey, load sanctioning, cabling, earthing pits, and commissioning.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Pan-India NOC &amp; CMS Support</h4>
                <p className="text-xs text-slate-300 mt-1">24×7 remote monitoring, automated billing, and post-installation maintenance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. ENQUIRY & TECHNICAL DESK (#enquire) ── */}
      <section id="enquire" className="py-12 sm:py-16 lg:py-20 bg-white text-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <span className="text-[11px] sm:text-xs font-bold text-[#005952] uppercase tracking-widest block mb-2">
            DIRECT TECHNICAL DESK
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
            Need pricing, site audit, or installation?
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto mb-10 leading-relaxed">
            Contact VLOXIA Systems directly for custom quotations, housing society proposals, or commercial EV charging hub deployments.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            <a
              href="tel:+919217900529"
              className="border border-[#D9D0BE] bg-white p-6 hover:border-[#005952] hover:shadow-lg transition-all flex flex-col items-center justify-center group"
            >
              <Phone className="w-5 h-5 text-[#005952] mb-2.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Phone Desk
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                +91 9217900529
              </span>
            </a>

            <a
              href="https://wa.me/919217900529?text=Hi%20VLOXIA,%20please%20share%20pricing%20and%20details%20for%20Tata%20Power%20EZ%20Charge%20EV%20chargers."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#D9D0BE] bg-white p-6 hover:border-[#005952] hover:shadow-lg transition-all flex flex-col items-center justify-center group"
            >
              <MessageCircle className="w-5 h-5 text-[#005952] mb-2.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                WhatsApp Quote
              </span>
              <span className="text-sm sm:text-base font-bold text-[#005952] mt-1">
                Instant Chat →
              </span>
            </a>

            <a
              href="mailto:vloxiasystems@gmail.com?subject=EV%20Charger%20Quote%20Inquiry"
              className="border border-[#D9D0BE] bg-white p-6 hover:border-[#005952] hover:shadow-lg transition-all flex flex-col items-center justify-center group"
            >
              <FileText className="w-5 h-5 text-[#005952] mb-2.5 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Official Email
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 mt-1 break-all">
                vloxiasystems@gmail.com
              </span>
            </a>
          </div>

          <p className="text-xs text-slate-500">
            Registered Corporate Office: A3/55, Sector 15, Rohini, Delhi 110089 • Mon – Sat: 9:00 AM – 7:00 PM IST
          </p>
        </div>
      </section>
    </div>
  );
}
