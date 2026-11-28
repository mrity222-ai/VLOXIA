import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  Zap,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Phone,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  Clock,
  Building2,
  Truck,
  Car,
  ChevronRight,
  ExternalLink,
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
  highlights: string[];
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
      { label: "Input Power", value: "230V, Single-Phase AC (16A)" },
      { label: "Output Power", value: "3.3 kW / 16A" },
      { label: "Connector", value: "Industrial 3-Pin Socket / Type 2" },
      { label: "Mounting & Weight", value: "Wall Mount · 2 kg Ultra-Compact" },
      { label: "Protection Rating", value: "IP54 Weatherproof" },
      { label: "Authentication", value: "RFID Tap / QR Code Scan" },
      { label: "Connectivity", value: "Wi-Fi & 4G Cellular" },
      { label: "Open Protocol", value: "OCPP 1.6J Compliant" },
      { label: "Dimensions", value: "310 × 220 × 90 mm" },
    ],
    highlights: [
      "Ultra-compact & lightweight design (only 2 kg) for seamless wall mounting",
      "Tap. Charge. Go. with instant RFID card authorization and QR scan",
      "Built-in over/under voltage and surge protection suite",
      "Authorised Tata Power OEM hardware with 3 Years Warranty",
    ],
    shopSlug: "tata-ez-3-3kw-ac",
  },
  {
    id: "7-4kw",
    kw: "7.4 kW",
    name: "AC Type 2 Smart Fast Charger",
    model: "Tata Power EZ Charge 7.4 kW",
    badge: "Most Popular · Societies",
    useCase: "Best for: Housing societies, guest parking, auto dealerships & corporate offices",
    image: "/chargers/tata-ez-7-4kw-ac.png",
    specs: [
      { label: "Input Power", value: "230V, Single-Phase AC (32A)" },
      { label: "Output Power", value: "7.4 kW / 32A" },
      { label: "Connector", value: "Tethered Type 2 Gun (IEC 62196-2)" },
      { label: "Mounting & Weight", value: "Wall / Pedestal Mount · 12.5 kg" },
      { label: "Protection Rating", value: "IP65 Weatherproof & IK10" },
      { label: "Authentication", value: "RFID / App QR / OTP Verification" },
      { label: "Connectivity", value: "Wi-Fi (4G Cellular Optional)" },
      { label: "Open Protocol", value: "OCPP 1.6J Compliant" },
      { label: "Dimensions", value: "300 × 250 × 140 mm" },
    ],
    highlights: [
      "Tethered Type 2 gun included — EV owners do not need to carry their own cable",
      "Full protection suite: Over/under voltage, surge, RCD leakage & emergency stop",
      "Overnight full charge for Nexon, Curvv, Punch, MG ZS EV, XUV400 in 6–8 hrs",
      "Cloud CMS enabled with remote firmware updates & scheduled charging",
    ],
    shopSlug: "tata-ez-7-4kw-ac",
  },
  {
    id: "30kw",
    kw: "30 kW",
    name: "DC Fast Charger · CCS-2",
    model: "OEV30K-1DCCS",
    badge: "Commercial Rapid DC",
    useCase: "Best for: Fleet depots, commercial hubs, logistics parks, electric buses & cabs",
    image: "/chargers/tata-ez-30kw-dc.png",
    specs: [
      { label: "Input Power", value: "3-Phase 415V AC ± 10%" },
      { label: "Output Range", value: "150–1000V DC, max 100A (30 kW)" },
      { label: "Connector", value: "Single CCS-2 Fast Charging Gun" },
      { label: "Mounting & Weight", value: "Wall / Ground Pedestal · ~70 kg" },
      { label: "Protection Rating", value: "IP55 Weatherproof, IK10 Impact" },
      { label: "Display & HMI", value: "7\" Interactive High-Brightness Touch" },
      { label: "Internal Backup", value: "1 Hour Inbuilt Battery Backup" },
      { label: "Connectivity", value: "Ethernet LAN / 3G-4G-5G / Wi-Fi" },
      { label: "Dimensions", value: "700 × 295 × 625 mm" },
    ],
    highlights: [
      "Rapid 0 to 80% charge in 45–55 minutes for passenger EVs and delivery fleets",
      "1% precision Class 1 energy meter with 50 session offline log memory",
      "1-hour battery backup ensures safe session closure during sudden grid failure",
      "Full FOTA (Firmware Over-The-Air) remote diagnostic and maintenance capability",
    ],
    shopSlug: "tata-ez-30kw-dc",
  },
  {
    id: "60kw",
    kw: "60 kW",
    name: "Dual-Gun DC Fast Charger · CCS-2",
    model: "OEV60K-2DCCS-LSC",
    badge: "Highway Corridor Grade",
    useCase: "Best for: Highways, malls, public transit hubs, bus terminals & fleet depots",
    image: "/chargers/tata-ez-60kw-dc.png",
    specs: [
      { label: "Input Power", value: "3-Phase 415V AC ± 10%" },
      { label: "Output Capacity", value: "150–1000V DC, max 200A total" },
      { label: "Gun Configuration", value: "Dual CCS-2 Guns (Dynamic Load Sharing)" },
      { label: "Power Distribution", value: "Single Gun: 60 kW | Dual Guns: 30 kW + 30 kW" },
      { label: "Mounting & Weight", value: "Heavy-duty Floor Standing · ~210 kg" },
      { label: "Protection Rating", value: "IP55 Weatherproof, IK10 Vandal-Resistant" },
      { label: "Conversion Efficiency", value: "≥ 95% High Conversion Efficiency" },
      { label: "Authentication", value: "RFID / App QR / Automated VIN" },
      { label: "Dimensions", value: "700 × 425 × 1525 mm" },
    ],
    highlights: [
      "Dynamic Load Balancing: 1 gun in use gets full 60 kW; 2 guns share 30 kW each",
      "Simultaneous charging for 2 electric vehicles with zero power fluctuation",
      "Turnkey revenue-ready CMS telemetry, automated UPI/app billing & tariff management",
      "Rugged all-weather outdoor floor unit engineered for 24x7 heavy corridor traffic",
    ],
    shopSlug: "tata-ez-60kw-dc",
  },
];

const COMPARISON_ROWS = [
  { parameter: "Power Output", c1: "3.3 kW", c2: "7.4 kW", c3: "30 kW", c4: "60 kW" },
  { parameter: "Charger Type", c1: "AC Slow / Normal", c2: "AC Fast Wallbox", c3: "DC Rapid Fast", c4: "DC Ultra-Fast Dual Gun" },
  { parameter: "Input Voltage", c1: "230V Single-Phase", c2: "230V Single-Phase", c3: "415V 3-Phase", c4: "415V 3-Phase" },
  { parameter: "Max Current", c1: "16A", c2: "32A", c3: "100A", c4: "200A (100A per gun)" },
  { parameter: "Connector Guns", c1: "3-Pin Socket / Type 2", c2: "Tethered Type 2 Gun", c3: "1 × CCS-2 Gun", c4: "2 × CCS-2 Guns" },
  { parameter: "Load Sharing", c1: "N/A", c2: "N/A", c3: "Single Dedicated", c4: "Dynamic (60 kW or 2×30 kW)" },
  { parameter: "Mounting Style", c1: "Wall Mount", c2: "Wall / Pedestal", c3: "Wall / Ground Pedestal", c4: "Floor-Standing Heavy Duty" },
  { parameter: "IP Rating", c1: "IP54 Weatherproof", c2: "IP65 Weatherproof", c3: "IP55, IK10 Impact", c4: "IP55, IK10 Vandal-Resistant" },
  { parameter: "Authentication", c1: "RFID / QR", c2: "RFID / QR / OTP", c3: "RFID / App QR / VIN", c4: "RFID / App QR / VIN" },
  { parameter: "Connectivity", c1: "Wi-Fi / 4G", c2: "Wi-Fi (4G optional)", c3: "LAN / 3G-4G-5G / Wi-Fi", c4: "LAN / 3G-4G-5G / Wi-Fi" },
  { parameter: "Protocol", c1: "OCPP 1.6J", c2: "OCPP 1.6J", c3: "OCPP 1.6J", c4: "OCPP 1.6J" },
  { parameter: "Net Weight", c1: "2 kg", c2: "12.5 kg", c3: "~70 kg", c4: "~210 kg" },
  { parameter: "Dimensions (mm)", c1: "310 × 220 × 90", c2: "300 × 250 × 140", c3: "700 × 295 × 625", c4: "700 × 425 × 1525" },
  { parameter: "Battery Backup", c1: "N/A", c2: "N/A", c3: "1 Hour Internal Backup", c4: "Graceful Grid Shutdown" },
  { parameter: "Target Users", c1: "Villas, Home, Office", c2: "Societies, Dealerships", c3: "Cars, Buses, Fleets", c4: "Highways, Malls, Fleets" },
];

export default function EvChargersCataloguePage() {
  return (
    <div className="min-h-screen bg-[#070D14] text-slate-100 font-sans selection:bg-[#00F2C2] selection:text-black">
      {/* ── 1. HERO SECTION ── */}
      <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 border-b border-slate-800/80 overflow-hidden">
        {/* Subtle glow background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#00F2C2]/10 via-transparent to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb & Alliance Badge */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs uppercase tracking-wider mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00F2C2]/10 text-[#00F2C2] border border-[#00F2C2]/30 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              AUTHORISED ALLIANCE
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 font-medium tracking-normal">
              VLOXIA × TATA POWER EZ CHARGE
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-5">
              Smart EV Charging <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2C2] via-teal-200 to-white">
                for Every Space.
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl mb-8">
              Authorised Tata Power AC & DC ultra-fast charging hardware for villas, residential societies, corporate campuses, auto dealerships, highway corridors, and commercial bus depots across India.
            </p>

            {/* Quick Spec Pills (From uploaded ev-chargers.html) */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold mb-10">
              <span className="px-3.5 py-1.5 rounded-full bg-[#112333] text-[#00F2C2] border border-cyan-900/50">
                3.3 kW – 60 kW
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#112333] text-[#00F2C2] border border-cyan-900/50">
                OCPP 1.6J Certified
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#112333] text-[#00F2C2] border border-cyan-900/50">
                App + RFID + QR Access
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#112333] text-[#00F2C2] border border-cyan-900/50">
                Indoor / Outdoor Weatherproof
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#112333] text-[#00F2C2] border border-cyan-900/50">
                Class 1 Energy Metering
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#enquire"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00F2C2] text-slate-950 font-bold text-sm sm:text-base hover:bg-[#00D9AE] transition-all shadow-lg shadow-[#00F2C2]/20 hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4" />
                Get a Custom Quote
              </a>
              <a
                href="/TP Charger Catalogue by VLOXIA.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 text-slate-200 hover:text-white border border-slate-700/80 font-semibold text-sm sm:text-base hover:bg-slate-800 transition-all hover:border-slate-600"
              >
                <FileText className="w-4 h-4 text-[#00F2C2]" />
                Download Brochure (PDF)
              </a>
              <Link
                href="/shop?category=ev-charging"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-slate-400 hover:text-[#00F2C2] font-semibold text-sm sm:text-base transition-colors"
              >
                View in Marketplace <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. PRODUCT CARDS GRID (4 CATALOGUE PRODUCTS) ── */}
      <section id="chargers-grid" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Tata Power EZ Charge Hardware Range
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From compact 2 kg single-phase residential wallboxes to 60 kW dual-gun heavy-duty DC highway fast chargers with automated dynamic load sharing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {CHARGERS.map((charger) => (
            <div
              key={charger.id}
              className="group flex flex-col bg-[#0D1824] rounded-2xl border border-slate-800 hover:border-[#00F2C2]/60 transition-all duration-300 shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-[#00F2C2]/10"
            >
              {/* Product Visual Container with gradient backdrop */}
              <div className="relative h-64 sm:h-72 w-full bg-gradient-to-b from-[#132334] to-[#0D1824] flex items-center justify-center p-6 border-b border-slate-800/80 overflow-hidden">
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide bg-[#00F2C2]/20 text-[#00F2C2] border border-[#00F2C2]/30 uppercase">
                  {charger.badge}
                </span>

                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={charger.image}
                    alt={charger.name}
                    width={360}
                    height={360}
                    className="max-h-full max-w-full object-contain filter drop-shadow-2xl transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                {/* kW Power tag & Title */}
                <div className="mb-3">
                  <div className="text-3xl font-black text-[#00F2C2] tracking-tight">
                    {charger.kw}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00F2C2] transition-colors leading-snug mt-1">
                    {charger.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-1">
                    {charger.useCase}
                  </p>
                </div>

                {/* Key Technical Specs Table */}
                <ul className="space-y-2 mb-6 flex-1 text-xs">
                  {charger.specs.slice(0, 6).map((spec, idx) => (
                    <li
                      key={idx}
                      className="flex justify-between items-center gap-2 py-1.5 border-t border-slate-800/70"
                    >
                      <span className="text-slate-400 font-medium">{spec.label}</span>
                      <span className="text-slate-200 font-semibold text-right">
                        {spec.value}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Card CTAs */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <a
                    href="#enquire"
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#00F2C2] text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-[#00D9AE] transition-all shadow-md shadow-[#00F2C2]/10"
                  >
                    Get a Quote
                  </a>
                  <Link
                    href={`/shop/${charger.shopSlug}`}
                    className="w-full flex items-center justify-center gap-1 py-2 px-4 rounded-xl bg-slate-900/80 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 text-xs font-semibold transition-all"
                  >
                    View Full Specs in Shop <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. TECHNICAL SPECIFICATIONS COMPARISON MATRIX ── */}
      <section className="py-16 md:py-24 bg-[#0A131C] border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#00F2C2] uppercase tracking-widest block mb-2">
              SIDE-BY-SIDE ENGINEERING BENCHMARK
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Comprehensive Specifications Matrix
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Detailed electrical, mechanical, and network connectivity comparison for informed infrastructure planning.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0E1A26] shadow-2xl">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[#122334] border-b border-slate-800 text-slate-300 text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-bold text-white">Parameter</th>
                  <th className="py-4 px-4 font-bold text-[#00F2C2]">3.3 kW AC Smart</th>
                  <th className="py-4 px-4 font-bold text-[#00F2C2]">7.4 kW AC Type 2</th>
                  <th className="py-4 px-4 font-bold text-[#00F2C2]">30 kW DC Fast</th>
                  <th className="py-4 px-4 font-bold text-[#00F2C2]">60 kW DC Dual-Gun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-[#0E1A26]" : "bg-[#0B151F]"}
                  >
                    <td className="py-3.5 px-5 font-semibold text-white">
                      {row.parameter}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-200">{row.c1}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-200">{row.c2}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-200">{row.c3}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-200">{row.c4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 4. TATA POWER NETWORK SCALE & TRUST ── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          <div className="bg-[#0E1A26] border border-slate-800 rounded-2xl p-6 text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00F2C2] mb-1">
              5,500+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
              Charging Points
            </div>
            <p className="text-xs text-slate-400 mt-1">Across residential & commercial sites</p>
          </div>
          <div className="bg-[#0E1A26] border border-slate-800 rounded-2xl p-6 text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00F2C2] mb-1">
              550+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
              Cities Covered
            </div>
            <p className="text-xs text-slate-400 mt-1">Metros, Tier-1, Tier-2 & highways</p>
          </div>
          <div className="bg-[#0E1A26] border border-slate-800 rounded-2xl p-6 text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00F2C2] mb-1">
              3,00,000+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
              Active EV Users
            </div>
            <p className="text-xs text-slate-400 mt-1">Connected on EZ Charge App</p>
          </div>
          <div className="bg-[#0E1A26] border border-slate-800 rounded-2xl p-6 text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00F2C2] mb-1">
              24×7
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-200 uppercase tracking-wider">
              NOC & On-Site Support
            </div>
            <p className="text-xs text-slate-400 mt-1">Dedicated VLOXIA engineering desk</p>
          </div>
        </div>

        {/* ── Official Tata Power EZ Charge App Download Banner ── */}
        <div className="bg-[#0A1622] rounded-3xl border border-cyan-900/40 p-6 sm:p-10 mb-16 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00F2C2]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00F2C2]/10 text-[#00F2C2] border border-[#00F2C2]/30 text-xs font-bold uppercase tracking-wider mb-3">
              Driver Mobility App
            </span>
            <h3 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
              Power Up with the <span className="text-[#00F2C2]">Tata Power EZ Charge App</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Find live charging points near you, view real-time socket availability, initiate remote charging sessions, and pay seamlessly via UPI &amp; prepaid wallet across 5,500+ stations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 relative z-10 shrink-0">
            {/* Google Play */}
            <a
              href="https://play.google.com/store/apps/details?id=com.tatapower.evapp&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#00F2C2] text-white hover:text-[#00F2C2] transition-all group shadow-lg"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a1.98 1.98 0 0 1-.61-1.428V3.242c0-.555.226-1.057.609-1.428zm11.235 11.238l2.083-2.084-11.83-6.83 9.747 8.914zm0 .003l-9.75 8.917 11.83-6.83-2.08-2.087zm1.053-1.054l2.802 1.618a1.2 1.2 0 0 0 1.2 0l-2.084-2.084-1.918.466z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-none">GET IT ON</div>
                <div className="text-sm font-bold text-white group-hover:text-[#00F2C2] leading-tight">Google Play</div>
              </div>
            </a>

            {/* Apple App Store */}
            <a
              href="https://apps.apple.com/in/app/tata-power-ez-charge/id1496350476"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#00F2C2] text-white hover:text-[#00F2C2] transition-all group shadow-lg"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.89c.63-.78 1.06-1.85.95-2.93-.92.04-2.07.63-2.73 1.4-.58.68-1.09 1.77-.96 2.83 1.04.08 2.11-.53 2.74-1.3" />
              </svg>
              <div className="text-left">
                <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-none">DOWNLOAD ON THE</div>
                <div className="text-sm font-bold text-white group-hover:text-[#00F2C2] leading-tight">App Store</div>
              </div>
            </a>
          </div>
        </div>

        {/* Why VLOXIA x Tata Power Alliance */}
        <div className="bg-gradient-to-r from-[#0C1723] via-[#0F1E2E] to-[#0C1723] rounded-3xl border border-slate-800 p-8 sm:p-12">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold text-[#00F2C2] uppercase tracking-widest block mb-2">
              WHY PARTNER WITH VLOXIA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              End-to-End Turnkey Execution by Authorised Partner
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              As an official Authorised Partner of Tata Power, VLOXIA manages everything from site feasibility and DISCOM electrical load sanctioning to physical installation, civil works, CMS onboarding, and ongoing AMC.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Genuine OEM Pricing & Warranty</h4>
                <p className="text-xs text-slate-400 mt-1">Direct factory procurement with verified Tata Power manufacturer warranty.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Certified Turnkey EPC</h4>
                <p className="text-xs text-slate-400 mt-1">Site survey, transformer sizing, cabling, earthing pits, and civil foundations.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Monetization & CMS Ready</h4>
                <p className="text-xs text-slate-400 mt-1">Instant tariff setting, UPI payments, driver RFID cards, and automated billing logs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. ENQUIRY & CONSULTATION DESK (#enquire) ── */}
      <section id="enquire" className="py-16 md:py-24 bg-[#081018] border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-[#00F2C2] uppercase tracking-widest block mb-2">
            DIRECT TECHNICAL DESK
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Need Pricing, Site Audit or Installation?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-10">
            Contact VLOXIA Systems directly for project pricing, institutional quotes, housing society proposals, or turnkey commercial fleet charging infrastructure.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10">
            {/* Phone */}
            <a
              href="tel:+919217900529"
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0E1A26] border border-slate-800 hover:border-[#00F2C2]/60 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#00F2C2]/10 border border-[#00F2C2]/30 flex items-center justify-center text-[#00F2C2] mb-3 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Call Direct
              </span>
              <span className="text-base font-bold text-white mt-1">
                +91 9217900529
              </span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919217900529?text=Hi%20VLOXIA,%20I%20am%20interested%20in%20Tata%20Power%20EZ%20Charge%20EV%20chargers."
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0E1A26] border border-slate-800 hover:border-[#00F2C2]/60 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#00F2C2]/10 border border-[#00F2C2]/30 flex items-center justify-center text-[#00F2C2] mb-3 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                WhatsApp Desk
              </span>
              <span className="text-base font-bold text-[#00F2C2] mt-1">
                Instant Chat
              </span>
            </a>

            {/* Email */}
            <a
              href="mailto:vloxiasystems@gmail.com?subject=EV%20Charger%20Quote%20Inquiry"
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0E1A26] border border-slate-800 hover:border-[#00F2C2]/60 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#00F2C2]/10 border border-[#00F2C2]/30 flex items-center justify-center text-[#00F2C2] mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Official Email
              </span>
              <span className="text-sm font-bold text-white mt-1 break-all">
                vloxiasystems@gmail.com
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>Corporate Office: A3/55, Sector 15, Rohini, Delhi 110089</span>
            <span>•</span>
            <span>Operating Hours: Mon – Sat: 9:00 AM – 7:00 PM IST</span>
          </div>
        </div>
      </section>
    </div>
  );
}
