"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import CalculatorHero from "@/components/calculators/CalculatorHero";
import {
  Leaf,
  Zap,
  Fuel,
  Users,
  Flame,
  ChevronDown,
  ArrowRight,
  Printer,
  ShieldCheck,
  Award,
  Sparkles,
  TreeDeciduous,
} from "lucide-react";
import { calculateCarbonFootprint, CarbonFootprintInput } from "@/lib/solar-logic";

const CARBON_FAQS = [
  {
    q: "What is the CEA India Grid Emission Factor used in this calculator?",
    a: "The Central Electricity Authority (CEA) of India publishes the official National Grid Emission Factor (CO₂ Baseline Database). The current national weighted average emission factor is 0.82 kg CO₂ equivalent per kWh of grid electricity consumed.",
  },
  {
    q: "How are Scope 1 and Scope 2 emissions defined?",
    a: "Scope 1 emissions are direct greenhouse gas emissions resulting from fuel consumed on-site (such as diesel generators, company fleet vehicles running on petrol/diesel, and cafeteria LPG). Scope 2 emissions are indirect emissions associated with purchased grid electricity.",
  },
  {
    q: "How does the ESG Score & Grade rating work?",
    a: "Our ESG Scoring framework evaluates annual carbon intensity per employee. Organizations with low emission intensity per capita score >80 (Grade A - Leader), 61-80 (Grade B - Strategic), and ≤60 (Grade C - Developing), aligning with SEBI Business Responsibility and Sustainability Reporting (BRSR) frameworks.",
  },
  {
    q: "How many trees are required to offset 1 ton of CO₂?",
    a: "On average, a mature broadleaf tree absorbs approximately 20 to 22 kg of carbon dioxide per year. Offsetting 1 Metric Ton (1,000 kg) of CO₂ requires approximately 50 mature trees absorbing emissions over an entire year.",
  },
  {
    q: "How can rooftop solar and EV charging improve our ESG Score?",
    a: "Switching from fossil-fuel grid power to captive rooftop solar directly eliminates Scope 2 emissions (0.82 kg CO₂/kWh). Replacing diesel fleet vehicles with EVs charged on clean energy eradicates Scope 1 emissions, rapidly moving your organization to Grade A Leader status.",
  },
  {
    q: "Does VLOXIA issue Green Carbon Audit certificates for corporate compliance?",
    a: "Yes. VLOXIA provides comprehensive corporate carbon accounting, Renewable Energy Certificate (REC) advisory, and turnkey solar + EV fleet infrastructure to help enterprises achieve Net-Zero milestones and comply with SEBI BRSR mandates.",
  },
];

export default function CarbonFootprintCalculatorPage() {
  // Input States with Defaults requested by user
  const [electricityKwh, setElectricityKwh] = useState<number>(5000);
  const [dieselLiters, setDieselLiters] = useState<number>(500);
  const [petrolLiters, setPetrolLiters] = useState<number>(200);
  const [lpgKg, setLpgKg] = useState<number>(100);
  const [employeesCount, setEmployeesCount] = useState<number>(50);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Real-time calculation
  const carbon = useMemo(() => {
    const input: CarbonFootprintInput = {
      electricityKwh,
      dieselLiters,
      petrolLiters,
      lpgKg,
      employeesCount,
    };
    return calculateCarbonFootprint(input);
  }, [electricityKwh, dieselLiters, petrolLiters, lpgKg, employeesCount]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <main className="min-h-screen bg-[#020B11] text-white">
      {/* ── 1. HERO SECTION (MATCHES SCREENSHOT) ── */}
      <CalculatorHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Calculators & Tools", href: "/calculators/solar-savings" },
          { label: "Carbon Footprint Calculator" },
        ]}
        titlePrefix="Audit your corporate carbon"
        titleHighlight="footprint"
        subtitle="Quantify Scope 1 & Scope 2 greenhouse gas emissions, evaluate your corporate ESG sustainability score, and model clean energy offsets."
        badge="CEA Indian Grid Baseline & SEBI BRSR Benchmark"
      />

      {/* ── 2. CALCULATOR SECTION ── */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ── LEFT: 5 INPUT SLIDERS (5 Cols) ── */}
            <div className="lg:col-span-5 bg-[#031521] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Monthly Energy &amp; Fuel Audit
                </span>
                <span className="text-xs text-[#00F2C2] font-semibold">
                  Interactive Sliders
                </span>
              </div>

              {/* 1. Electricity Consumption */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#00F2C2]" />
                    <label className="text-xs font-bold text-slate-300">
                      Electricity Consumption (kWh / mo)
                    </label>
                  </div>
                  <span className="text-sm font-black text-[#00F2C2]">
                    {electricityKwh.toLocaleString("en-IN")} kWh
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={250}
                  value={electricityKwh}
                  onChange={(e) => setElectricityKwh(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>0 kWh</span>
                  <span>50,000 kWh</span>
                  <span>1,00,000 kWh</span>
                </div>
              </div>

              {/* 2. Diesel Consumption */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Fuel className="w-3.5 h-3.5 text-[#FFB020]" />
                    <label className="text-xs font-bold text-slate-300">
                      Diesel Fuel (Litres / mo)
                    </label>
                  </div>
                  <span className="text-sm font-black text-[#FFB020]">
                    {dieselLiters.toLocaleString("en-IN")} L
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={50}
                  value={dieselLiters}
                  onChange={(e) => setDieselLiters(Number(e.target.value))}
                  className="w-full accent-[#FFB020] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>0 L</span>
                  <span>5,000 L</span>
                  <span>10,000 L</span>
                </div>
              </div>

              {/* 3. Petrol Consumption */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Fuel className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <label className="text-xs font-bold text-slate-300">
                      Petrol Fleet (Litres / mo)
                    </label>
                  </div>
                  <span className="text-sm font-black text-[#3B82F6]">
                    {petrolLiters.toLocaleString("en-IN")} L
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5000}
                  step={25}
                  value={petrolLiters}
                  onChange={(e) => setPetrolLiters(Number(e.target.value))}
                  className="w-full accent-[#3B82F6] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>0 L</span>
                  <span>2,500 L</span>
                  <span>5,000 L</span>
                </div>
              </div>

              {/* 4. LPG Consumption */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-[#EC4899]" />
                    <label className="text-xs font-bold text-slate-300">
                      LPG &amp; Heating (kg / mo)
                    </label>
                  </div>
                  <span className="text-sm font-black text-[#EC4899]">
                    {lpgKg.toLocaleString("en-IN")} kg
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2000}
                  step={10}
                  value={lpgKg}
                  onChange={(e) => setLpgKg(Number(e.target.value))}
                  className="w-full accent-[#EC4899] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>0 kg</span>
                  <span>1,000 kg</span>
                  <span>2,000 kg</span>
                </div>
              </div>

              {/* 5. Employees Count */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-300" />
                    <label className="text-xs font-bold text-slate-300">
                      Total Staff &amp; Workforce Count
                    </label>
                  </div>
                  <span className="text-sm font-black text-white">
                    {employeesCount} Staff
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={1000}
                  step={5}
                  value={employeesCount}
                  onChange={(e) => setEmployeesCount(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>1</span>
                  <span>500</span>
                  <span>1,000+</span>
                </div>
              </div>

            </div>

            {/* ── RIGHT: EMISSION AUDIT CARDS & BREAKDOWN (7 Cols) ── */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Primary Carbon Card */}
              <div className="bg-gradient-to-br from-[#021824] to-[#01141D] border border-[#00F2C2]/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-widest text-[#00F2C2]">
                      Total Annual Carbon Footprint
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        {carbon.totalAnnualCo2Tons}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-[#00F2C2]">
                        Metric Tons CO₂ / Year
                      </span>
                    </div>
                  </div>

                  {/* ESG Score Badge */}
                  <div className="text-right bg-[#004D40]/50 border border-[#00F2C2]/50 px-4 py-2.5 rounded-xl">
                    <span className="text-[11px] uppercase tracking-wide text-slate-300 block font-semibold">
                      ESG Rating
                    </span>
                    <span className="text-xl font-black text-[#00F2C2]">
                      {carbon.esgScore}/100
                    </span>
                    <span className="text-[11px] text-emerald-400 block font-semibold">
                      {carbon.esgGrade}
                    </span>
                  </div>
                </div>

                {/* 3 Metric Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">
                      Emissions Per Employee
                    </span>
                    <span className="text-lg font-black text-white block">
                      {carbon.emissionsPerEmployee} Tons
                    </span>
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      Per staff member / yr
                    </span>
                  </div>

                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">
                      Trees Needed to Neutralize
                    </span>
                    <span className="text-lg font-black text-emerald-400 block">
                      {carbon.treesNeeded.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      Mature trees absorbing CO₂
                    </span>
                  </div>

                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">
                      Compliance Standard
                    </span>
                    <span className="text-sm font-bold text-[#00F2C2] block">
                      SEBI BRSR / GHG
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      Scope 1 &amp; Scope 2 audit
                    </span>
                  </div>
                </div>

                {/* Benchmark Factors Note */}
                <div className="text-xs text-slate-400 flex items-center gap-2 pt-3 border-t border-slate-800">
                  <Sparkles className="w-4 h-4 text-[#00F2C2] shrink-0" />
                  <span>
                    Emission Factors: CEA Grid (0.82 kg/kWh), Diesel (2.68 kg/L), Petrol (2.31 kg/L), LPG (2.98 kg/kg).
                  </span>
                </div>
              </div>

              {/* Source-wise Breakdown */}
              <div className="bg-[#031521] border border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                  Emissions Breakdown by Source (Scope 1 &amp; 2)
                </h3>

                <div className="space-y-3.5">
                  {carbon.breakdown.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-300">{item.name}</span>
                        <span className="text-slate-400 font-medium">
                          {item.tons} Tons ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-[#020B11] border border-slate-800 rounded-2xl">
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <TreeDeciduous className="w-4 h-4 text-[#00F2C2]" />
                    <span>Want to Neutralize Emissions to Net-Zero?</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Our captive solar PV &amp; EV fleet charging systems eliminate up to 95% of facility carbon.
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-200 text-xs font-semibold hover:border-slate-500 hover:text-white transition-colors"
                  >
                    <Printer className="w-4 h-4 text-slate-400" />
                    <span>Print Audit</span>
                  </button>

                  <Link
                    href={`/contact?service=carbon-neutrality&co2=${carbon.totalAnnualCo2Tons}`}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#00F2C2] text-slate-950 text-xs font-black hover:bg-[#33f5ce] transition-transform hover:scale-105 shadow-md shadow-[#00F2C2]/20"
                  >
                    <span>Offset Footprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ── 3. FAQ SECTION ── */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-12 border-t border-slate-800 bg-[#01090E]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00F2C2] block mb-2">
              Carbon Knowledgebase
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Carbon Footprint &amp; ESG <span className="text-[#00F2C2]">FAQs</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {CARBON_FAQS.map((faq, idx) => {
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
