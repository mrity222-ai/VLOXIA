"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Award,
  Zap,
  Users,
  Building2,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const CHANNEL_TYPES = [
  "Dealers & Distributors",
  "Solar & EV Installers",
  "EPC Contractors",
  "Electrical System Integrators",
  "Commercial Business Development Partners",
];

const PARTNER_BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Stock Supply Guarantee",
    desc: "Ensure the availability of guaranteed hardware stocks prepared to provide prompt supply for your installations, dealers, and project sites.",
  },
  {
    icon: Award,
    title: "Direct OEM Commercial Pricing",
    desc: "Access Tier-1 wholesale volume pricing on EV chargers, solar modules, and lithium batteries to protect and maximize your project margins.",
  },
  {
    icon: Zap,
    title: "Field Engineering Assistance",
    desc: "Our senior electrical engineers assist your team with single-line diagrams, civil foundation guides, and DISCOM grid-clearance liaisoning.",
  },
  {
    icon: Users,
    title: "Qualified Regional Project Leads",
    desc: "We route incoming commercial and residential turnkey inquiries in your operating geography directly to certified channel network partners.",
  },
];

export default function PartnersPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    category: "dealer",
    region: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "PARTNER",
          fullName: formData.fullName,
          companyName: formData.companyName,
          phone: formData.phone,
          email: formData.email,
          city: formData.region,
          customerType: "Dealer / Channel Partner",
          message: `Channel Partner Application for Category: ${formData.category} in Region: ${formData.region}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit partner application");

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-[#005952] selection:text-white">
      
      {/* ── 1. HERO SECTION (HOMEPAGE FULL-BLEED CINEMATIC DARK STYLE) ── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] flex items-center bg-black overflow-hidden select-none border-b border-[#082434]">
        {/* Full-bleed background image aligned to right */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/legacy/reaching-for-endless-growth-bg.png"
            alt="Join the VLOXIA partner network & OEM alliances"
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
            <span className="text-slate-400">Ecosystem</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Channel partners</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5 max-w-3xl">
            Join the VLOXIA partner network &amp; OEM alliances
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed mb-8 max-w-2xl font-normal">
            We collaborate with established OEM technology giants and certified hardware manufacturers to deliver reliable, certified, and performance-proven clean energy solutions across India.
          </p>

          {/* Outlined Action Button with Mint Arrow */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#partner-application"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
            >
              <span>APPLY AS PARTNER</span>
              <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              href="/solutions/ev-charging"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 text-white/80 hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors"
            >
              <span>EXPLORE EV HARDWARE →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. CHANNEL PARTNER APPLICATION FORM SECTION (NOW POSITION 2 DIRECTLY AFTER HERO!) ── */}
      <section id="partner-application" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100 bg-slate-50/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Context & Guidelines */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950 leading-tight">
                Join the <span className="text-shimmer font-bold">VLOXIA Partner Network</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
                We are building a pan-India network of authorized dealers, installers, and EPC partners. Scale your clean energy business with guaranteed inventory, OEM pricing, and full technical training.
              </p>

              <div className="space-y-3 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Partner Categories We Welcome:
                </p>
                <div className="flex flex-wrap gap-2">
                  {CHANNEL_TYPES.map((type, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-white text-slate-800 text-xs font-medium border border-gray-200 shadow-2xs"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#005952]" />
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 space-y-3 mt-6">
                <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                  <Phone className="w-4 h-4 text-[#005952]" />
                  <span>Alliance Desk: +91 81788 104 56</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                  <Mail className="w-4 h-4 text-[#005952]" />
                  <span>vloxiasystems@gmail.com</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Clean Form Container */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.15}>
              <div className="rounded-xs border border-[#D9D0BE]/80 bg-white p-8 sm:p-10 shadow-xs">
                <div className="mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-950">
                    Channel Partner Application
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Submit your business details and our channel alliance team will get in touch within 24 hours.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-4 mb-6 rounded-xs bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700">
                    {errorMsg}
                  </div>
                )}

                {submitted ? (
                  <div className="p-8 rounded-xs bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-emerald-900">
                      Application Received!
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                      Thank you for applying to the VLOXIA Partner Network. Our partnership manager will review your submission and contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Contact person name"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="Registered business name"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="partner@company.com"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Partner Category *
                        </label>
                        <select
                          required
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        >
                          <option value="dealer">Dealer / Distributor</option>
                          <option value="installer">EV / Solar Installer</option>
                          <option value="epc">EPC Contractor</option>
                          <option value="integrator">Electrical System Integrator</option>
                          <option value="oem">Technology OEM Supplier</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Operating Region / State *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.region}
                          onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                          placeholder="e.g. Delhi NCR, Maharashtra, Gujarat..."
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#032B28] hover:bg-[#005952] text-white font-bold uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all text-xs cursor-pointer active:scale-95 disabled:opacity-50"
                      >
                        <span>{isSubmitting ? "Submitting Application..." : "Submit Partner Application"}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2]" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* ── 3. "WHY SHOULD YOU PARTNER?" / CHANNEL ADVANTAGES (NOW POSITION 3) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950">
                Why Should You <span className="text-shimmer font-bold">Partner?</span>
              </h2>
            </div>
            <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
              Gain a deeper understanding of the features offered by partner services according to your business scale, inventory needs, and regional outreach.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Grid with brand badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PARTNER_BENEFITS.map((benefit, idx) => {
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

      {/* ── 4. SHOWCASE: OEM TECHNOLOGY ALLIANCES ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <ScrollReveal>
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 max-w-2xl">
                Backed by Proven <span className="text-[#005952]">OEM Engineering</span>
              </h2>
              <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
                We collaborate with premier hardware pioneers to bring certified, reliable clean energy infrastructure across India.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 2-Column Wide Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: TATA EZ POWER */}
          <ScrollReveal delay={0.1}>
            <div className="rounded-xs border border-[#D9D0BE]/80 p-8 flex flex-col justify-between hover:border-[#005952] hover:bg-white hover:shadow-xl transition-all h-full bg-slate-50/60">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#005952]">
                    Strategic OEM Partner
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Authorized Integrator</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-950 tracking-tight">
                    TATA EZ POWER
                  </h3>
                  <p className="text-sm font-medium text-slate-500 mt-1">
                    EV Charging Technology Partner
                  </p>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  Tata EZ Power provides an extensive portfolio of high-efficiency AC wallboxes and ultra-fast DC charging infrastructure. Our partnership enables VLOXIA to deliver Tata-backed charging hardware with certified reliability and pan-India SLA support.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {[
                    "AC Wallboxes (3.3 kW – 22 kW)",
                    "DC Fast Chargers (30 kW – 120 kW+)",
                    "Fleet & Public Hub CMS",
                    "Smart Dynamic Load Balancing",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-gray-200/60">
                <Link
                  href="/solutions/ev-charging"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#005952] hover:text-[#00F2C2] uppercase tracking-wider transition-colors group"
                >
                  <span>Explore Tata Powered EV Solutions</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: LITHIUM BESS ALLIANCE */}
          <ScrollReveal delay={0.2}>
            <div className="rounded-xs border border-[#D9D0BE]/80 p-8 flex flex-col justify-between hover:border-[#005952] hover:bg-white hover:shadow-xl transition-all h-full bg-slate-50/60">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#005952]">
                    Tier-1 Storage Alliances
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>UL / BIS Certified</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-950 tracking-tight">
                    Industrial LiFePO4 Energy Storage
                  </h3>
                  <p className="text-sm font-medium text-slate-500 mt-1">
                    Utility BESS &amp; Microgrid Systems
                  </p>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  We partner with top-tier lithium cell manufacturers to integrate high-density LiFePO4 energy storage systems equipped with liquid thermal management, aerosol fire-suppression, and remote telemetry monitoring.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {[
                    "10-Year / 6,000 Cycle Performance Warranty",
                    "Modular Rack & Containerized Packages",
                    "Sub-10ms Fast UPS Automatic Transfer",
                    "Active Cell Balancing & Cloud Telemetry",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-gray-200/60">
                <Link
                  href="/solutions/energy-storage"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#005952] hover:text-[#00F2C2] uppercase tracking-wider transition-colors group"
                >
                  <span>Explore Storage Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

    </div>
  );
}
