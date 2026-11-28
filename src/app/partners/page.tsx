"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Headphones } from "lucide-react";
import ScrollReveal from "../../components/animations/ScrollReveal";

const ALLIANCE_CARDS = [
  {
    icon: ShieldCheck,
    title: "Authorised Tata Power Alliance",
    desc: "Certified products, OEM pricing, genuine warranty.",
    tag: "Genuine OEM Partnership",
  },
  {
    icon: Zap,
    title: "Turnkey Execution",
    desc: "Site Audit, Design, Installation, Commissioning.",
    tag: "End-to-End SLA Delivery",
  },
  {
    icon: Headphones,
    title: "Pan-India Service & NOC Support",
    desc: "Installation ke baad monitoring + support.",
    tag: "24/7 Operations & Maintenance",
  },
];

export default function PartnersPage() {
  return (
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-[#005952] selection:text-white">
      {/* ── 1. HERO SECTION (TEXT-ONLY CINEMATIC DARK BACKGROUND, NO STOCK IMAGES) ── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-center bg-[#04101A] text-white overflow-hidden select-none border-b border-[#082434]">
        {/* Subtle radial ambient glow */}
        <div className="absolute inset-0 bg-radial from-slate-900/60 via-[#04101A] to-black pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20 w-full">
          {/* Breadcrumb */}
          <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">Alliance</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Authorised Partner</span>
          </div>

          {/* Header Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-[#00F2C2]/15 border border-[#00F2C2]/40 text-[#00F2C2] text-xs font-bold uppercase tracking-widest mb-4">
            <span>AUTHORISED ALLIANCE</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5 max-w-4xl">
            VLOXIA x Tata Power - <span className="text-[#00F2C2]">Authorised Alliance</span>
          </h1>

          {/* Sub Heading */}
          <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed mb-8 max-w-2xl font-normal">
            VLOXIA is an authorised partner of Tata Power, delivering certified clean energy, solar &amp; EV charging solutions across India.
          </p>

          {/* Buttons: GET A CUSTOM QUOTE & EXPLORE OUR SOLUTIONS */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 bg-[#032B28] border border-[#00F2C2]/60 hover:bg-[#005952] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all shadow-md group"
            >
              <span>GET A CUSTOM QUOTE</span>
              <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 border border-white/60 text-white hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all"
            >
              <span>EXPLORE OUR SOLUTIONS →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. THREE ALLIANCE VALUE PILLARS (NO STOCK IMAGES) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <ScrollReveal>
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 mb-3">
              Certified Infrastructure Delivery &amp; SLA Commitment
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              As an authorised partner of Tata Power, VLOXIA brings end-to-end technical expertise, genuine equipment warranties, and certified commissioning across government, commercial, and residential sectors.
            </p>
          </div>
        </ScrollReveal>

        {/* The 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {ALLIANCE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="h-full rounded-xs border border-[#D9D0BE]/80 p-8 flex flex-col justify-between hover:border-[#005952] hover:shadow-xl transition-all bg-white group">
                  <div>
                    {/* Top Accent Icon & Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xs bg-[#032B28] text-[#00F2C2] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#005952] bg-[#005952]/10 px-2 py-1 rounded-xs">
                        {card.tag}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-xl font-bold text-slate-950 tracking-tight mb-3">
                      {card.title}
                    </h3>

                    {/* Card Text Description */}
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#005952] group-hover:text-[#00F2C2] transition-colors">
                    <span>Verified Alliance Pillar</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── 3. BOTTOM CTA STRIP (CLEAN DARK BG, NO STOCK IMAGES) ── */}
      <section className="bg-[#020b14] text-white py-12 sm:py-16 border-t border-[#082434]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Ready to deploy clean energy with Tata Power backing?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Connect with our senior technical desk for feasibility audits, commercial quotes, and DISCOM clearances.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#00F2C2] text-slate-950 hover:bg-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            <span>GET A CUSTOM QUOTE</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
