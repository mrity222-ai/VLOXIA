"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Sun,
  Zap,
  Home,
  Building,
  Factory,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Leaf,
  Printer,
  ArrowRight,
  Info,
  CheckCircle2,
} from "lucide-react";
import {
  INDIAN_STATES,
  CustomerCategory,
  calculateSolarSavings,
  SolarSavingsInput,
} from "@/lib/solar-logic";

interface Props {
  isEmbedded?: boolean;
}

export default function SolarSavingsCalculator({ isEmbedded = false }: Props) {
  // Input States
  const [method, setMethod] = useState<"bill" | "units" | "roof">("bill");
  const [monthlyBill, setMonthlyBill] = useState<number>(4500);
  const [monthlyUnits, setMonthlyUnits] = useState<number>(550);
  const [roofArea, setRoofArea] = useState<number>(600);
  const [roofUnit, setRoofUnit] = useState<"sqft" | "sqm">("sqft");
  const [roofAvailability, setRoofAvailability] = useState<number>(70);

  const [stateId, setStateId] = useState<string>("delhi");
  const [category, setCategory] = useState<CustomerCategory>("residential");
  const [customTariff, setCustomTariff] = useState<number | undefined>(undefined);
  const [withSubsidy, setWithSubsidy] = useState<boolean>(true);

  // Active state data
  const activeState = useMemo(() => {
    return INDIAN_STATES.find((s) => s.id === stateId) || INDIAN_STATES[0];
  }, [stateId]);

  const effectiveTariff = customTariff !== undefined ? customTariff : activeState.defaultTariff;

  // Real-time calculation
  const result = useMemo(() => {
    const input: SolarSavingsInput = {
      method,
      monthlyBill,
      monthlyUnits,
      roofArea,
      roofUnit,
      roofAvailability,
      stateId,
      category,
      customTariff: effectiveTariff,
      withSubsidy,
    };
    return calculateSolarSavings(input);
  }, [method, monthlyBill, monthlyUnits, roofArea, roofUnit, roofAvailability, stateId, category, effectiveTariff, withSubsidy]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className={`w-full ${isEmbedded ? "max-w-7xl mx-auto" : "max-w-7xl mx-auto"}`}>
      {/* Main Grid: Controls on Left, Live Financial Insights on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ── LEFT COLUMN: INPUT CONTROLS (5 Cols) ── */}
        <div className="lg:col-span-5 bg-[#031521] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          {/* Method Selection Tabs */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              1. Calculation Method
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#020B11] border border-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setMethod("bill")}
                className={`py-2 px-2 text-xs font-semibold rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                  method === "bill"
                    ? "bg-[#005952] text-[#00F2C2] shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>₹ Monthly Bill</span>
              </button>
              <button
                type="button"
                onClick={() => setMethod("units")}
                className={`py-2 px-2 text-xs font-semibold rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                  method === "units"
                    ? "bg-[#005952] text-[#00F2C2] shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>⚡ Units (kWh)</span>
              </button>
              <button
                type="button"
                onClick={() => setMethod("roof")}
                className={`py-2 px-2 text-xs font-semibold rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                  method === "roof"
                    ? "bg-[#005952] text-[#00F2C2] shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>🏠 Roof Area</span>
              </button>
            </div>
          </div>

          {/* Dynamic Input depending on Method */}
          <div className="mb-6">
            {method === "bill" && (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Electricity Bill
                  </span>
                  <span className="text-lg font-black text-[#00F2C2]">
                    ₹{monthlyBill.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={100000}
                  step={500}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹1,000</span>
                  <span>₹50,000</span>
                  <span>₹1,00,000+</span>
                </div>
              </div>
            )}

            {method === "units" && (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Monthly Consumption (Units)
                  </span>
                  <span className="text-lg font-black text-[#00F2C2]">
                    {monthlyUnits.toLocaleString("en-IN")} kWh
                  </span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={10000}
                  step={50}
                  value={monthlyUnits}
                  onChange={(e) => setMonthlyUnits(Number(e.target.value))}
                  className="w-full accent-[#00F2C2] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>100 kWh</span>
                  <span>5,000 kWh</span>
                  <span>10,000+ kWh</span>
                </div>
              </div>
            )}

            {method === "roof" && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Rooftop Area Available
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-black text-[#00F2C2]">
                        {roofArea.toLocaleString("en-IN")}
                      </span>
                      <div className="flex bg-[#020B11] border border-slate-700 rounded-md text-[11px] p-0.5">
                        <button
                          type="button"
                          onClick={() => setRoofUnit("sqft")}
                          className={`px-1.5 py-0.5 rounded-sm ${roofUnit === "sqft" ? "bg-[#005952] text-[#00F2C2]" : "text-slate-400"}`}
                        >
                          Sq.Ft
                        </button>
                        <button
                          type="button"
                          onClick={() => setRoofUnit("sqm")}
                          className={`px-1.5 py-0.5 rounded-sm ${roofUnit === "sqm" ? "bg-[#005952] text-[#00F2C2]" : "text-slate-400"}`}
                        >
                          Sq.M
                        </button>
                      </div>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={10000}
                    step={50}
                    value={roofArea}
                    onChange={(e) => setRoofArea(Number(e.target.value))}
                    className="w-full accent-[#00F2C2] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-400">
                      Shadow-Free Usable Availability:
                    </span>
                    <span className="text-xs font-bold text-[#00F2C2]">
                      {roofAvailability}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={100}
                    step={5}
                    value={roofAvailability}
                    onChange={(e) => setRoofAvailability(Number(e.target.value))}
                    className="w-full accent-[#00F2C2] cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* State / Region Dropdown */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              2. State / Region (Irradiation &amp; Tariff Data)
            </label>
            <select
              value={stateId}
              onChange={(e) => {
                setStateId(e.target.value);
                setCustomTariff(undefined); // Reset tariff override to state default
              }}
              className="w-full bg-[#020B11] border border-slate-700 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:border-[#00F2C2] transition-colors"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s.id} value={s.id} className="bg-[#020B11] text-white">
                  {s.name} (~{s.monthlyGenPerKw} kWh/kW/mo • Default ₹{s.defaultTariff}/kWh)
                </option>
              ))}
            </select>
          </div>

          {/* Customer Category */}
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              3. Customer Category &amp; Benchmark Pricing
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setCategory("residential")}
                className={`p-3 rounded-xl border text-center transition-all ${
                  category === "residential"
                    ? "bg-[#005952]/40 border-[#00F2C2] text-white"
                    : "bg-[#020B11] border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <Home className="w-4 h-4 mx-auto mb-1 text-[#00F2C2]" />
                <span className="block text-xs font-bold">Residential</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">₹57,000/kW</span>
              </button>

              <button
                type="button"
                onClick={() => setCategory("commercial")}
                className={`p-3 rounded-xl border text-center transition-all ${
                  category === "commercial"
                    ? "bg-[#005952]/40 border-[#00F2C2] text-white"
                    : "bg-[#020B11] border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <Building className="w-4 h-4 mx-auto mb-1 text-[#00F2C2]" />
                <span className="block text-xs font-bold">Commercial</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">₹49,000/kW</span>
              </button>

              <button
                type="button"
                onClick={() => setCategory("industrial")}
                className={`p-3 rounded-xl border text-center transition-all ${
                  category === "industrial"
                    ? "bg-[#005952]/40 border-[#00F2C2] text-white"
                    : "bg-[#020B11] border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                <Factory className="w-4 h-4 mx-auto mb-1 text-[#00F2C2]" />
                <span className="block text-xs font-bold">Industrial</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">₹45,000/kW</span>
              </button>
            </div>
          </div>

          {/* Electricity Tariff Rate Override */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Grid Tariff Rate (₹ / kWh)
              </label>
              <span className="text-xs font-semibold text-[#00F2C2]">
                ₹{effectiveTariff.toFixed(2)} / Unit
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={4}
                max={15}
                step={0.25}
                value={effectiveTariff}
                onChange={(e) => setCustomTariff(Number(e.target.value))}
                className="flex-1 accent-[#00F2C2] cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setCustomTariff(undefined)}
                className="text-[11px] text-slate-400 hover:text-[#00F2C2] underline"
                title="Reset to State Default"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Subsidy Toggle (Residential only) */}
          {category === "residential" ? (
            <div className="p-3.5 bg-[#004D40]/30 border border-[#00F2C2]/40 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#00F2C2] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">
                    PM Surya Ghar Muft Bijli Yojana
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Direct Central Subsidy up to ₹78,000
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={withSubsidy}
                  onChange={(e) => setWithSubsidy(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-slate-700 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#00F2C2]"></div>
              </label>
            </div>
          ) : (
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 text-xs flex items-center gap-2">
              <Info className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Commercial &amp; Industrial installations qualify for 40% accelerated depreciation (Section 32).</span>
            </div>
          )}

        </div>

        {/* ── RIGHT COLUMN: LIVE OUTPUT RESULTS & CASHFLOW (7 Cols) ── */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Top Big Result Card */}
          <div className="bg-gradient-to-br from-[#021824] to-[#01141D] border border-[#00F2C2]/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-48 h-48 bg-[#00F2C2]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-[#00F2C2]">
                  Recommended System Capacity
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    {result.recommendedCapacity}
                  </span>
                  <span className="text-xl font-bold text-[#00F2C2]">kW Grid-Tied PV</span>
                </div>
                <span className="text-xs text-slate-400 mt-1 block">
                  Requires ~{result.roofAreaRequiredSqFt} sq.ft shadow-free rooftop area
                </span>
              </div>

              {result.subsidy > 0 && (
                <div className="text-right bg-[#004D40]/50 border border-[#00F2C2]/50 px-4 py-2.5 rounded-xl">
                  <span className="text-[11px] uppercase tracking-wide text-slate-300 block font-semibold">
                    PM Surya Ghar Subsidy
                  </span>
                  <span className="text-xl font-black text-[#00F2C2]">
                    -₹{result.subsidy.toLocaleString("en-IN")}
                  </span>
                </div>
              )}
            </div>

            {/* Financial Summary 4-Column Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800/80">
                <span className="text-[11px] font-medium text-slate-400 block mb-1">
                  Monthly Savings
                </span>
                <span className="text-lg font-black text-white block">
                  ₹{result.monthlySavings.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-emerald-400 mt-0.5 block">
                  ~{result.monthlyGen} kWh / month
                </span>
              </div>

              <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800/80">
                <span className="text-[11px] font-medium text-slate-400 block mb-1">
                  Annual Savings
                </span>
                <span className="text-lg font-black text-white block">
                  ₹{result.annualSavings.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-emerald-400 mt-0.5 block">
                  ~{result.annualGen.toLocaleString("en-IN")} kWh / yr
                </span>
              </div>

              <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800/80">
                <span className="text-[11px] font-medium text-slate-400 block mb-1">
                  Net Investment
                </span>
                <span className="text-lg font-black text-[#00F2C2] block">
                  ₹{result.netInvestment.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">
                  Gross: ₹{result.grossCost.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="bg-[#020E17]/80 p-3.5 rounded-xl border border-slate-800/80">
                <span className="text-[11px] font-medium text-slate-400 block mb-1">
                  Simple Payback
                </span>
                <span className="text-lg font-black text-white block">
                  {result.paybackYears} Years
                </span>
                <span className="text-[10px] text-[#00F2C2] font-semibold mt-0.5 block">
                  {result.annualRoi}% Annual ROI
                </span>
              </div>
            </div>

            {/* 30-Year Wealth & Environmental Impact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">
                    30-Year Cumulative Savings (3% Inf.)
                  </span>
                  <span className="text-xl font-black text-emerald-400">
                    ₹{result.thirtyYearSavings.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5 text-[#00F2C2]" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">
                    Environmental Impact / Year
                  </span>
                  <span className="text-sm font-bold text-white">
                    {result.annualCo2SavedTons} Tons CO₂ avoided (~{result.annualTreesEquivalent} trees)
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive 30-Year Cashflow SVG Chart */}
          <div className="bg-[#031521] border border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  30-Year Compounding Cashflow &amp; Net Wealth
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Accounting for 0.5% annual module degradation &amp; 3% annual grid tariff inflation
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#005952] text-[#00F2C2]">
                Break-Even @ ~{result.paybackYears} Yrs
              </span>
            </div>

            {/* SVG Visual Graph */}
            <div className="w-full h-44 relative mt-2">
              <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="savingsGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00F2C2" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00F2C2" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal guidelines */}
                <line x1="0" y1="20" x2="500" y2="20" stroke="#1e293b" strokeDasharray="3 3" />
                <line x1="0" y1="70" x2="500" y2="70" stroke="#1e293b" strokeDasharray="3 3" />
                <line x1="0" y1="120" x2="500" y2="120" stroke="#1e293b" strokeDasharray="3 3" />

                {/* Cashflow Curve Path */}
                {(() => {
                  const maxWealth = result.thirtyYearSavings;
                  const points = result.cashflow.map((cf, idx) => {
                    const x = (idx / 29) * 500;
                    const y = 140 - ((cf.cumulativeSavings / (maxWealth || 1)) * 120);
                    return `${x},${y}`;
                  });
                  const pathD = `M 0,140 L ` + points.join(" L ");
                  const areaD = pathD + ` L 500,140 Z`;

                  return (
                    <>
                      <path d={areaD} fill="url(#savingsGradient)" />
                      <path d={pathD} fill="none" stroke="#00F2C2" strokeWidth="2.5" />
                    </>
                  );
                })()}

                {/* Break-even point marker */}
                {(() => {
                  const paybackIndex = Math.min(29, Math.max(1, Math.round(result.paybackYears)));
                  const x = (paybackIndex / 29) * 500;
                  return (
                    <g transform={`translate(${x}, 40)`}>
                      <line x1="0" y1="0" x2="0" y2="100" stroke="#FFB020" strokeDasharray="2 2" strokeWidth="1.5" />
                      <circle cx="0" cy="50" r="4" fill="#FFB020" />
                      <text x="5" y="10" fill="#FFB020" fontSize="9" fontWeight="bold">Payback</text>
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="flex justify-between text-[11px] text-slate-500 mt-2 px-1">
              <span>Year 1 (₹{result.annualSavings.toLocaleString("en-IN")})</span>
              <span>Year 10</span>
              <span>Year 20</span>
              <span className="text-[#00F2C2] font-semibold">Year 30 (₹{result.thirtyYearSavings.toLocaleString("en-IN")})</span>
            </div>
          </div>

          {/* Action Row: Request Quotation / Print */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-[#020B11] border border-slate-800 rounded-2xl">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00F2C2]" />
                <span>Ready to lock in zero electricity bills?</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Our certified engineers handle DISCOM net metering &amp; PM Surya Ghar sanction.
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-200 text-xs font-semibold hover:border-slate-500 hover:text-white transition-colors"
                title="Print / Save PDF Report"
              >
                <Printer className="w-4 h-4 text-slate-400" />
                <span>Save PDF</span>
              </button>

              <Link
                href={`/contact?service=solar&kw=${result.recommendedCapacity}&state=${stateId}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#00F2C2] text-slate-950 text-xs font-black hover:bg-[#33f5ce] transition-transform hover:scale-105 shadow-md shadow-[#00F2C2]/20"
              >
                <span>Get Free Site Survey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
