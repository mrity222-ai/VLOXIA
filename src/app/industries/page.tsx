"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Zap,
  Building2,
  Factory,
  Car,
  HeartPulse,
  Sparkles,
} from "lucide-react";

interface AccordionItem {
  title: string;
  desc: string;
  highlights?: string[];
}

interface Industry {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  image: string;
  badge: string;
  icon: any;
  accordions: AccordionItem[];
}

const industriesData: Industry[] = [
  {
    id: "residential",
    title: "Residential & Societies",
    tagline: "Smart Home Energy & Private Charging",
    summary:
      "Seamless, user-centric clean energy ecosystems designed for homeowners, apartment communities, and modern residential societies.",
    image: "/Industries/Residential.png",
    badge: "Homes & Condos",
    icon: Building2,
    accordions: [
      {
        title: "Rooftop Solar & Hybrid Inverters",
        desc: "High-efficiency Tier-1 monocrystalline panels paired with hybrid smart inverters for maximum rooftop solar yield and net-metering benefits.",
        highlights: ["1 kW to 10 kW residential setups", "Up to 80% grid bill reduction", "MNRE subsidy compliant"],
      },
      {
        title: "Smart Home EV Wallbox Charging",
        desc: "Type-2 smart wallbox AC chargers with automated night-time load balancing, RFID access control, and smartphone app scheduling.",
        highlights: ["7.4 kW / 11 kW fast home charging", "Dynamic phase balancing", "Weatherproof IP65 enclosure"],
      },
      {
        title: "Lithium Energy Storage (BESS) Backup",
        desc: "Compact modular LiFePO4 battery storage delivering seamless instant switchover during power outages without diesel genset pollution.",
        highlights: ["Modular 5 kWh to 20 kWh stacks", "6,000+ cycle life warranty", "Zero maintenance & zero noise"],
      },
      {
        title: "Housing Society Microgrids & Shared Bays",
        desc: "Turnkey multi-tenant EV charging bays with automated billing per apartment and shared rooftop solar for common area lighting.",
        highlights: ["OCPP 1.6J compliant backend", "Individual tenant sub-metering", "Automated revenue settlement"],
      },
    ],
  },
  {
    id: "commercial",
    title: "Commercial & Corporate",
    tagline: "Workplaces, Malls & Tech Parks",
    summary:
      "Scalable clean energy infrastructure engineered to slash operational electricity expenses, meet ESG milestones, and attract electric vehicle fleets.",
    image: "/Industries/Commercial.png",
    badge: "Offices & Malls",
    icon: Building2,
    accordions: [
      {
        title: "Commercial Rooftop Solar EPC",
        desc: "Turnkey engineering, procurement, and construction of commercial solar plants with accelerated depreciation tax benefits.",
        highlights: ["50 kW to 500 kW+ installations", "Payback within 3 to 4 years", "CEIG and net-metering approvals"],
      },
      {
        title: "Public & Employee Destination EV Hubs",
        desc: "High-uptime dual-gun AC and DC fast chargers integrated with cloud CMS, automated UPI revenue collection, and dynamic power balancing.",
        highlights: ["22 kW AC to 60 kW DC hubs", "Custom tenant billing portal", "24/7 remote telemetry"],
      },
      {
        title: "Commercial Peak Shaving & UPS BESS",
        desc: "High-rate lithium battery banks engineered to eliminate expensive grid peak demand surcharges and provide zero-latency backup.",
        highlights: ["Cuts contract demand penalties", "Sub-10ms automatic transfer", "Silent, clean power continuity"],
      },
      {
        title: "Microgrid Telemetry & Real-Time NOC",
        desc: "Cloud-connected energy dashboards delivering live power flow analytics, inverter alerts, and preventive maintenance telemetry.",
        highlights: ["Single-pane web & mobile app", "Automated generation reports", "SLA-backed uptime guarantees"],
      },
    ],
  },
  {
    id: "industrial",
    title: "Industrial & Manufacturing",
    tagline: "Factories, Warehouses & Heavy Duty",
    summary:
      "Ruggedized clean power systems designed to handle severe inductive motor loads, eliminate voltage sags, and support heavy manufacturing.",
    image: "/Industries/Industrial.png",
    badge: "Heavy Manufacturing",
    icon: Factory,
    accordions: [
      {
        title: "Megawatt-Scale Captive Solar Parks",
        desc: "Large-capacity ground-mount and shed-roof solar installations providing stable, predictable power at a fraction of industrial grid tariffs.",
        highlights: ["1 MW to 10 MW captive projects", "Levelized cost under ₹3.50/kWh", "Complete HT evacuation setup"],
      },
      {
        title: "Inductive Load Stabilizing & Harmonic Mitigation",
        desc: "Active harmonic filters and ultra-fast reactive power compensation preventing CNC machines and robotic lines from tripping.",
        highlights: ["Power factor correction to >0.99", "Eliminates DISCOM low-PF penalties", "Surge and transient suppression"],
      },
      {
        title: "Containerized Utility BESS for Black Start",
        desc: "Turnkey containerized lithium iron phosphate battery systems capable of supporting factory black-starts and diesel abatement.",
        highlights: ["0.5 MWh to 4 MWh modules", "Direct HT grid integration", "Replaces polluting diesel gensets"],
      },
      {
        title: "Heavy Electric Machinery & Yard Charging",
        desc: "Ruggedized high-output DC chargers built for electric forklifts, yard tractors, and internal plant logistics vehicles.",
        highlights: ["IP55 dust & oil-resistant", "Dual-gun simultaneous output", "Heavy industrial duty cycles"],
      },
    ],
  },
  {
    id: "mobility",
    title: "Mobility & Fleet Hubs",
    tagline: "Transit Depots, Logistics & Cabs",
    summary:
      "Turnkey ultra-fast DC charging infrastructure engineered for electric delivery vans, commercial bus fleets, and public corridor corridors.",
    image: "/Industries/Mobility.png",
    badge: "Fleets & Highway Hubs",
    icon: Car,
    accordions: [
      {
        title: "Dual-Gun DC Ultra-Fast Highway Corridor Hubs",
        desc: "60 kW to 240 kW CCS2 high-power charging bays delivering rapid turnarounds for commercial fleets and highway travelers.",
        highlights: ["Liquid-cooled high-speed guns", "Dynamic load allocation", "Integrated RFID & UPI payment"],
      },
      {
        title: "Fleet Telemetry & Overnight Smart Scheduling",
        desc: "Smart fleet management integration connecting battery status, dispatch schedules, and depot charging queues to eliminate bottlenecks.",
        highlights: ["Automated off-peak charge scheduling", "SOC threshold monitoring", "Driver authentication"],
      },
      {
        title: "Dedicated High-Tension Substation Infrastructure",
        desc: "End-to-end electrical substation planning, step-down transformers, switchgear, and safety clearances for high-capacity fleet depots.",
        highlights: ["11kV / 33kV substation engineering", "HT panel & breaker synchronization", "DISCOM liaisoning support"],
      },
      {
        title: "Solar-Powered Fleet Hubs & Zero-Emission Depots",
        desc: "Integrated solar canopy charging hubs that combine clean energy generation directly with electric fleet depot charging operations.",
        highlights: ["100% green fleet verification", "Shaded solar fleet parking", "Lowest levelized cost of energy"],
      },
    ],
  },
  {
    id: "institutional",
    title: "Institutional & Healthcare",
    tagline: "Hospitals, Campuses & Government Facilities",
    summary:
      "Mission-critical resilience and zero-failure clean power engineered for life safety, public facilities, and educational institutes.",
    image: "/Industries/Institutional.png",
    badge: "Critical Infrastructure",
    icon: HeartPulse,
    accordions: [
      {
        title: "Critical Healthcare Uninterrupted Power (UPS + BESS)",
        desc: "True zero-transfer time power continuity for surgical suites, ICUs, diagnostic labs, and life-support medical electronics.",
        highlights: ["Zero-millisecond switchover", "Redundant dual-inverter topology", "Clean medical-grade sine wave output"],
      },
      {
        title: "Green Campus Solar EPC (Universities & Schools)",
        desc: "Large-scale educational campus solar installations generating long-term electricity savings while serving as active clean energy learning labs.",
        highlights: ["Campus rooftop & ground-mount solar", "Educational display dashboards", "Substantial operational cost savings"],
      },
      {
        title: "Public Sector & Government CAPEX/OPEX Deployments",
        desc: "Fully compliant public sector procurement with flexible CAPEX, RESCO / OPEX, and hybrid government financing models.",
        highlights: ["GeM portal compliance", "MNRE tender specifications", "Dedicated SLA & O&M coverage"],
      },
      {
        title: "Central & State Subsidy Policy Navigation",
        desc: "Comprehensive regulatory liaisoning, net-metering approvals, CEIG safety clearances, and institutional subsidy processing.",
        highlights: ["End-to-end CEIG approvals", "DISCOM net-metering execution", "Government subsidy claim management"],
      },
    ],
  },
];

const SECTOR_BENEFITS = [
  {
    icon: ShieldCheck,
    title: "High Inductive Load Engineering",
    desc: "Engineered specifically for heavy factories and machinery, eliminating voltage dips and equipment tripping.",
  },
  {
    icon: Zap,
    title: "OCPP 1.6J/2.0.1 Cloud CMS",
    desc: "Complete remote telemetry, tenant billing, dynamic load balancing, and real-time charger status monitoring.",
  },
  {
    icon: HeartPulse,
    title: "Sub-Second Critical Power & BESS",
    desc: "Microsecond transfer systems providing zero-downtime backup for hospitals, data rooms, and surgical suites.",
  },
  {
    icon: CheckCircle2,
    title: "CEIG & DISCOM Compliance",
    desc: "End-to-end liaisoning for electrical safety clearance, high-tension synchronization, and net-metering approvals.",
  },
];

export default function IndustriesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState(0);

  const currentIndustry = industriesData[activeTab];

  return (
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-[#005952] selection:text-white">
      
      {/* ── 1. HERO SECTION (HOMEPAGE FULL-BLEED CINEMATIC DARK STYLE) ── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] flex items-center bg-black overflow-hidden select-none border-b border-[#082434]">
        {/* Full-bleed background image aligned to right */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/Industries/Commercial.png"
            alt="Clean energy ecosystems engineered for your industry"
            fill
            priority
            className="object-cover object-right md:object-center"
            sizes="100vw"
          />
          {/* Cinematic Left Vignette Overlay ensuring text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 lg:via-black/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">Solutions</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Industries</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5 max-w-3xl">
            Clean energy ecosystems engineered for your industry
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed mb-8 max-w-2xl font-normal">
            From strategic planning to turnkey commissioning, we power India&apos;s premier enterprises, homes, and fleets with unmatched precision and safety.
          </p>

          {/* Outlined Action Button with Mint Arrow */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#sector-navigator"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
            >
              <span>EXPLORE SECTORS</span>
              <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 text-white/80 hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors"
            >
              <span>REQUEST SECTOR AUDIT →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. "WHY SHOULD YOU PARTNER?" / SECTOR ADVANTAGES ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950">
                Why Choose <span className="text-shimmer font-bold">Sector-Specific Engineering?</span>
              </h2>
            </div>
            <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
              Gain a deeper understanding of features customized according to your site&apos;s load characteristics, regulatory guidelines, and duty cycle.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Grid with brand badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SECTOR_BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div
                  className="rounded-xs border border-[#D9D0BE]/80 p-8 sm:p-10 hover:border-[#005952] hover:shadow-xl transition-all h-full bg-white"
                >
                  <div className="w-11 h-11 rounded-xs bg-[#032B28] text-[#00F2C2] flex items-center justify-center mb-6 shrink-0 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── 3. INTERACTIVE SECTOR NAVIGATOR & ACCORDIONS SECTION ── */}
      <section id="sector-navigator" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
              Select Your <span className="text-[#005952]">Industry Vertical</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Horizontal Industry Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-gray-200 scrollbar-none">
            {industriesData.map((ind, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={ind.id}
                  onClick={() => {
                    setActiveTab(idx);
                    setActiveAccordion(0);
                  }}
                  className={`px-5 py-2.5 rounded-xs text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#032B28] text-white shadow-md border border-[#032B28]"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {ind.title}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Active Industry Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Active Industry Overview & Image */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <div className="relative w-full h-64 sm:h-80 rounded-xs overflow-hidden shadow-sm border border-gray-100 group">
                <Image
                  src={currentIndustry.image}
                  alt={currentIndustry.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-xs text-xs font-bold text-slate-800 shadow-xs">
                  {currentIndustry.badge}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#005952] font-mono">
                  {currentIndustry.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-950">
                  {currentIndustry.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {currentIndustry.summary}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#005952] hover:text-[#00F2C2] uppercase tracking-wider transition-colors group"
                >
                  <span>Request Custom {currentIndustry.title} Proposal</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Numbered 01-04 Accordions for Active Industry */}
          <div className="lg:col-span-7 space-y-4">
            {currentIndustry.accordions.map((acc, idx) => {
              const isActive = activeAccordion === idx;
              return (
                <ScrollReveal key={idx} delay={idx * 0.08}>
                  <div
                    onClick={() => setActiveAccordion(idx)}
                    className={`cursor-pointer transition-all duration-200 rounded-xs p-6 sm:p-7 ${
                      isActive
                        ? "bg-[#032B28] text-white shadow-md border border-[#032B28]"
                        : "bg-white hover:bg-slate-50 border border-[#D9D0BE]/80 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-xs ${
                          isActive ? "bg-[#00F2C2] text-[#032B28]" : "bg-black/5 text-slate-800"
                        }`}>
                          0{idx + 1}
                        </span>
                        <h4 className={`text-base sm:text-lg font-bold ${
                          isActive ? "text-white" : "text-slate-950"
                        }`}>
                          {acc.title}
                        </h4>
                      </div>
                      <div>
                        {isActive ? (
                          <ChevronUp className="w-5 h-5 text-white" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {isActive && (
                      <div className="mt-4 pl-11 pt-3 border-t border-white/20 space-y-3">
                        <p className="text-sm text-slate-200 leading-relaxed">
                          {acc.desc}
                        </p>

                        {acc.highlights && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                            {acc.highlights.map((h, hIdx) => (
                              <div key={hIdx} className="flex items-center gap-2 text-xs font-medium text-white">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#00F2C2] shrink-0" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 4. BOTTOM DARK CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <ScrollReveal>
          <div className="rounded-xs bg-[#032B28] border border-[#0F352E] text-white p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00F2C2]">
                Sector Consulting
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Speak with Our <span className="text-[#00F2C2]">Industry Engineering Desk</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you are architecting a multi-tenant residential EV microgrid or an industrial megawatt solar installation, our senior engineers provide complete feasibility and single-line design.
              </p>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#005952] hover:bg-[#00F2C2] hover:text-[#032B28] text-white font-bold text-xs uppercase tracking-wider rounded-xs transition-all"
                >
                  <span>Book a Sector Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
