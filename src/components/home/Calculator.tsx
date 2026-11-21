"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import SolarSavingsCalculator from "@/components/calculators/SolarSavingsCalculator";

export default function Calculator() {
  return (
    <section className="relative bg-[#020B11] text-white py-16 sm:py-20 lg:py-24 border-t border-b border-slate-800/80 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Heading matching screenshot aesthetic */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003B33] border border-[#00F2C2]/40 text-[#00F2C2] text-xs font-semibold tracking-wide mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#00F2C2]" />
              <span>Real-Time Clean Energy Economics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Solar Savings &amp; <span className="text-[#00F2C2]">Subsidy Calculator</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Estimate your recommended plant capacity, PM Surya Ghar central subsidy (up to ₹78,000), 
              payback period, and 30-year cumulative wealth accumulation in real time.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/solar-roi-calculator"
              className="text-xs font-bold text-slate-300 hover:text-[#00F2C2] px-4 py-2.5 rounded-xl border border-slate-800 hover:border-[#00F2C2]/40 transition-colors"
            >
              C&amp;I ROI Calculator →
            </Link>
            <Link
              href="/carbon-footprint-calculator"
              className="text-xs font-bold text-slate-300 hover:text-[#00F2C2] px-4 py-2.5 rounded-xl border border-slate-800 hover:border-[#00F2C2]/40 transition-colors"
            >
              Carbon Footprint →
            </Link>
          </div>
        </div>

        {/* Embedded Calculator */}
        <SolarSavingsCalculator isEmbedded={true} />

      </div>
    </section>
  );
}
