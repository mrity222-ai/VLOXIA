"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import CalculatorHero from "@/components/calculators/CalculatorHero";
import {
  TrendingUp,
  Zap,
  ShieldCheck,
  Building2,
  Factory,
  ChevronDown,
  ArrowRight,
  Printer,
  Sparkles,
  DollarSign,
  Calendar,
} from "lucide-react";
import { calculateSolarRoi, SolarRoiInput } from "@/lib/solar-logic";

const SOLAR_ROI_FAQS = [
  {
    q: "How does the commercial solar ROI timeline work?",
    a: "Commercial and industrial solar plants typically achieve full capital payback within 3.5 to 5 years. After payback, the plant delivers free clean power for the remaining 20+ years of its 25-30 year warrantied lifecycle, yielding up to 300%+ lifetime return on investment.",
  },
  {
    q: "Can businesses claim accelerated tax depreciation on solar assets?",
    a: "Yes. Under Section 32 of the Indian Income Tax Act, commercial and industrial enterprises can claim 40% accelerated depreciation on solar PV capital expenditures in the first financial year, drastically reducing corporate tax liability and accelerating payback.",
  },
  {
    q: "How are annual maintenance and O&M expenses factored in?",
    a: "Solar PV has no moving parts and minimal ongoing operational costs. Typical Annual Operations & Maintenance (O&M) costs average around 1% to 1.5% of total capital expenditure, covering automated module washing, drone thermography, and annual inverter health audits.",
  },
  {
    q: "What is the difference between CAPEX and OPEX / RESCO models?",
    a: "In a CAPEX model, the client owns the asset, claims accelerated depreciation, and enjoys 100% of the bill savings. In an OPEX/RESCO (Power Purchase Agreement) model, VLOXIA or our financial partners fund, install, and operate the plant, and you purchase clean power at a 20-40% discount to grid tariffs with zero upfront investment.",
  },
  {
    q: "How does solar generation vary between summer and monsoon seasons?",
    a: "Our algorithm uses a conservative annual benchmark of 4.0 peak sunshine hours per day, which already accounts for seasonal monsoon attenuation and winter smog variations across Indian industrial corridors.",
  },
  {
    q: "What tier of equipment does VLOXIA install for commercial plants?",
    a: "We deploy Tier-1 BloombergNEF (BNEF) listed TOPCon and Bifacial N-type solar modules paired with IP66-rated string inverters from leading global manufacturers with 10-12 year standard warranties and 25-year linear performance guarantees.",
  },
];

export default function SolarRoiCalculatorPage() {
  // Input Sliders with Defaults specified by user
  const [systemCost, setSystemCost] = useState<number>(500000);
  const [systemCapacityKw, setSystemCapacityKw] = useState<number>(10);
  const [currentRate, setCurrentRate] = useState<number>(8);
  const [subsidyAmount, setSubsidyAmount] = useState<number>(78000);
  const [monthlyBill, setMonthlyBill] = useState<number>(15000);
  const [annualMaintenance, setAnnualMaintenance] = useState<number>(5000);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Real-time calculation
  const roi = useMemo(() => {
    const input: SolarRoiInput = {
      systemCost,
      systemCapacityKw,
      currentRate,
      subsidyAmount,
      monthlyBill,
      annualMaintenance,
    };
    return calculateSolarRoi(input);
  }, [systemCost, systemCapacityKw, currentRate, subsidyAmount, monthlyBill, annualMaintenance]);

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
          { label: "Solar ROI Calculator" },
        ]}
        titlePrefix="Project your industrial solar"
        titleHighlight="returns"
        subtitle="Model capital expenditure, 25-year cumulative cashflow, accelerated tax depreciation, and multi-year return on clean energy investments."
        badge="Enterprise & C&I Financial Model"
      />

      {/* ── 2. CALCULATOR SECTION ── */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ── LEFT: 6 INTERACTIVE SLIDERS (5 Cols) ── */}
            <div className="lg:col-span-5 bg-[#031521] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Project Financial Parameters
                </span>
                <span className="text-xs text-[#00F2C2] font-semibold">
                  Adjust Sliders
                </span>
              </div>

              {/* 1. System Cost */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Total System Capital Cost (₹)
                  </label>
                  <span className="text-sm font-black text-[#00F2C2]">
                    ₹{systemCost.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={25000000}
                  step={50000}
                  value={systemCost}
                  onChange={(e) => {
                    const newCost = Number(e.target.value);
                    setSystemCost(newCost);
                    if (subsidyAmount > newCost * 0.4) {
                      setSubsidyAmount(Math.round(newCost * 0.4));
                    }
                  }}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹50K</span>
                  <span>₹1.25 Cr</span>
                  <span>₹2.5 Cr+</span>
                </div>
              </div>

              {/* 2. System Capacity */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    System Capacity (kW)
                  </label>
                  <span className="text-sm font-black text-white">
                    {systemCapacityKw} kW
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={1000}
                  step={1}
                  value={systemCapacityKw}
                  onChange={(e) => setSystemCapacityKw(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>1 kW</span>
                  <span>500 kW</span>
                  <span>1,000 kW</span>
                </div>
              </div>

              {/* 3. Current Grid Rate */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Current Electricity Rate (₹/Unit)
                  </label>
                  <span className="text-sm font-black text-white">
                    ₹{currentRate} / kWh
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  step={0.5}
                  value={currentRate}
                  onChange={(e) => setCurrentRate(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹1</span>
                  <span>₹12.5</span>
                  <span>₹25</span>
                </div>
              </div>

              {/* 4. Subsidy Amount */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Subsidy / Incentive (₹)
                  </label>
                  <span className="text-sm font-black text-[#00F2C2]">
                    ₹{subsidyAmount.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={Math.round(systemCost * 0.4)}
                  step={5000}
                  value={subsidyAmount}
                  onChange={(e) => setSubsidyAmount(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹0</span>
                  <span>Max 40% of Cost</span>
                  <span>₹{Math.round(systemCost * 0.4).toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* 5. Current Monthly Bill */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Current Monthly Bill (₹)
                  </label>
                  <span className="text-sm font-black text-white">
                    ₹{monthlyBill.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={3500000}
                  step={5000}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹1,000</span>
                  <span>₹15 Lakh</span>
                  <span>₹35 Lakh+</span>
                </div>
              </div>

              {/* 6. Annual Maintenance O&M */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-slate-300">
                    Annual Maintenance (O&amp;M) (₹)
                  </label>
                  <span className="text-sm font-black text-slate-300">
                    ₹{annualMaintenance.toLocaleString("en-IN")} / yr
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={1000}
                  value={annualMaintenance}
                  onChange={(e) => setAnnualMaintenance(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹0</span>
                  <span>₹50,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

            </div>

            {/* ── RIGHT: LIVE ROI CARDS & 25-YEAR CASHFLOW CHART (7 Cols) ── */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Primary ROI Metric Card */}
              <div className="bg-gradient-to-br from-[#021824] to-[#01141D] border border-[#00F2C2]/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-widest text-[#00F2C2]">
                      Annualized Return on Investment
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        {roi.roiPercent}%
                      </span>
                      <span className="text-sm font-semibold text-emerald-400">Annual ROI</span>
                    </div>
                  </div>

                  <div className="text-right bg-[#004D40]/50 border border-[#00F2C2]/50 px-4 py-2.5 rounded-xl">
                    <span className="text-[11px] uppercase tracking-wide text-slate-300 block font-semibold">
                      Simple Payback Period
                    </span>
                    <span className="text-2xl font-black text-[#00F2C2]">
                      {roi.paybackYears} Years
                    </span>
                  </div>
                </div>

                {/* 4 Financial Metric Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">Net Investment</span>
                    <span className="text-base sm:text-lg font-black text-white block">
                      ₹{roi.netInvestment.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      After subsidy
                    </span>
                  </div>

                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">Annual Solar Gen</span>
                    <span className="text-base sm:text-lg font-black text-white block">
                      {roi.annualGeneration.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      kWh / year
                    </span>
                  </div>

                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">Annual Net Benefit</span>
                    <span className="text-base sm:text-lg font-black text-emerald-400 block">
                      ₹{roi.annualNetBenefit.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] text-slate-500 mt-0.5 block">
                      Net of O&amp;M
                    </span>
                  </div>

                  <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800">
                    <span className="text-[11px] text-slate-400 block mb-1">25-Yr Net Profit</span>
                    <span className="text-base sm:text-lg font-black text-[#00F2C2] block">
                      ₹{roi.lifetimeProfit25.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] text-emerald-400 mt-0.5 block">
                      Cumulative return
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 flex items-center gap-2 pt-3 border-t border-slate-800">
                  <Sparkles className="w-4 h-4 text-[#00F2C2] shrink-0" />
                  <span>
                    Based on ~4 peak sunshine hours/day average across Indian industrial corridors.
                  </span>
                </div>
              </div>

              {/* 25-Year Break-Even Cashflow SVG Chart */}
              <div className="bg-[#031521] border border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      25-Year Cumulative Cash Flow &amp; Break-Even Timeline
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Visualizing initial CAPEX recovery and 25-year exponential net surplus
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#004D40] text-[#00F2C2]">
                    Break-Even @ Year {Math.ceil(roi.paybackYears)}
                  </span>
                </div>

                {/* SVG Visual Graph */}
                <div className="w-full h-44 relative mt-2">
                  <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="roiGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#00F2C2" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#00F2C2" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Zero baseline */}
                    <line x1="0" y1="100" x2="500" y2="100" stroke="#334155" strokeWidth="1.5" />
                    <text x="5" y="96" fill="#94a3b8" fontSize="9">Break-Even (₹0)</text>

                    {/* Chart line path */}
                    {(() => {
                      const maxProfit = Math.max(1, roi.lifetimeProfit25);
                      const minVal = -roi.netInvestment;
                      const range = maxProfit - minVal;

                      const points = roi.cashflow.map((cf) => {
                        const x = (cf.year / 25) * 500;
                        const normalized = (cf.balance - minVal) / (range || 1);
                        const y = 140 - (normalized * 130);
                        return `${x},${y}`;
                      });

                      const pathD = `M ` + points.join(" L ");
                      const areaD = pathD + ` L 500,140 L 0,140 Z`;

                      return (
                        <>
                          <path d={areaD} fill="url(#roiGradient)" />
                          <path d={pathD} fill="none" stroke="#00F2C2" strokeWidth="2.5" />
                        </>
                      );
                    })()}

                    {/* Year 0 Initial Outlay Marker */}
                    <circle cx="0" cy="140" r="4" fill="#ef4444" />
                    <text x="8" y="142" fill="#ef4444" fontSize="9">Initial CAPEX</text>
                  </svg>
                </div>

                <div className="flex justify-between text-[11px] text-slate-500 mt-2 px-1">
                  <span className="text-rose-400 font-semibold">Year 0 (-₹{roi.netInvestment.toLocaleString("en-IN")})</span>
                  <span>Year 5</span>
                  <span>Year 15</span>
                  <span className="text-[#00F2C2] font-semibold">Year 25 (+₹{roi.lifetimeProfit25.toLocaleString("en-IN")})</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-[#020B11] border border-slate-800 rounded-2xl">
                <div>
                  <div className="text-sm font-bold text-white">
                    Need a Detailed C&amp;I Techno-Commercial DPR?
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    We prepare bankable Detailed Project Reports with PVSyst simulations.
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-200 text-xs font-semibold hover:border-slate-500 hover:text-white transition-colors"
                  >
                    <Printer className="w-4 h-4 text-slate-400" />
                    <span>Print Report</span>
                  </button>

                  <Link
                    href={`/contact?service=commercial-solar&kw=${systemCapacityKw}&cost=${systemCost}`}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#00F2C2] text-slate-950 text-xs font-black hover:bg-[#33f5ce] transition-transform hover:scale-105 shadow-md shadow-[#00F2C2]/20"
                  >
                    <span>Request Proposal</span>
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
              Financial Knowledgebase
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Commercial &amp; Industrial Solar ROI <span className="text-[#00F2C2]">FAQs</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {SOLAR_ROI_FAQS.map((faq, idx) => {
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
