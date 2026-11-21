"use client";

import React, { useState } from "react";
import CalculatorHero from "@/components/calculators/CalculatorHero";
import SolarSavingsCalculator from "@/components/calculators/SolarSavingsCalculator";
import { ChevronDown } from "lucide-react";

const SOLAR_SAVINGS_FAQS = [
  {
    q: "How does the PM Surya Ghar: Muft Bijli Yojana subsidy work in this calculator?",
    a: "Under the Ministry of New & Renewable Energy (MNRE) guidelines, residential consumers receive a direct DBT central subsidy of ₹30,000 per kW for the first 2 kW (totaling ₹60,000), and ₹18,000 for the 3rd kW. The maximum central subsidy is capped at ₹78,000 for systems of 3 kW and above with Domestic Content Requirement (DCR) compliant solar panels.",
  },
  {
    q: "How is the 30-year compounding savings calculated?",
    a: "Our algorithm projects 30 years of solar performance by applying a realistic 0.5% annual degradation to Tier-1 TOPCon/Mono PERC solar modules, alongside a conservative 3.0% annual grid tariff inflation based on historical State Electricity Regulatory Commission (SERC) tariff orders.",
  },
  {
    q: "What is the standard shadow-free rooftop space requirement?",
    a: "A high-efficiency 1 kW solar plant requires approximately 90 to 100 square feet of unobstructed, shadow-free south-facing rooftop area. Our calculator factors in usable availability percentages to ensure your plant generates peak solar power throughout the year.",
  },
  {
    q: "How does Net Metering work with state DISCOMs?",
    a: "With a bi-directional net meter installed by your local DISCOM, excess solar power generated during peak sunshine hours is exported to the grid. At the end of the billing cycle, exported units are deducted from your imported grid consumption, dropping your electricity bill by up to 90%.",
  },
  {
    q: "Can Commercial and Industrial consumers claim the central subsidy?",
    a: "The PM Surya Ghar subsidy is specifically dedicated to residential rooftops. Commercial and industrial installations do not receive direct DBT subsidies, but can claim 40% accelerated tax depreciation under Section 32 of the Income Tax Act, resulting in rapid capital tax write-offs.",
  },
  {
    q: "Does VLOXIA handle DISCOM net metering permits and subsidy filing?",
    a: "Yes. VLOXIA provides end-to-end turnkey EPC services. We handle rooftop shadow analysis, DISCOM load sanction approvals, bi-directional net meter testing and commissioning, and National Portal DBT subsidy claim processing.",
  },
];

export default function SolarSavingsCalculatorPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#020B11] text-white">
      {/* ── 1. HERO SECTION (MATCHES REFERENCE SCREENSHOT EXACTLY) ── */}
      <CalculatorHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Calculators & Tools", href: "/calculators/solar-savings" },
          { label: "Solar Savings Calculator" },
        ]}
        titlePrefix="Calculate your clean energy savings &"
        titleHighlight="subsidy"
        subtitle="Understand your recommended plant size, PM Surya Ghar DBT subsidy up to ₹78,000, 30-year compounding wealth accumulation, and real-time payback metrics."
        badge="MNRE & PM Surya Ghar Benchmark"
      />

      {/* ── 2. CALCULATOR SECTION ── */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12">
        <SolarSavingsCalculator isEmbedded={false} />
      </section>

      {/* ── 3. FAQ SECTION ── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-12 border-t border-slate-800 bg-[#01090E]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00F2C2] block mb-2">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Solar Savings &amp; Subsidy <span className="text-[#00F2C2]">Frequently Asked Questions</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {SOLAR_SAVINGS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border border-slate-800 rounded-xl bg-[#02131D] overflow-hidden transition-colors hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-semibold text-white focus:outline-hidden"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#00F2C2] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
