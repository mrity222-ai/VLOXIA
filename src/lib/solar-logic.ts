// Centralized Solar & Energy Calculation Engine for VLOXIA

export interface StateData {
  id: string;
  name: string;
  monthlyGenPerKw: number; // kWh generated per kW per month
  defaultTariff: number;   // INR per kWh
}

export const INDIAN_STATES: StateData[] = [
  { id: "delhi", name: "Delhi (NCR)", monthlyGenPerKw: 125, defaultTariff: 8.0 },
  { id: "up", name: "Uttar Pradesh", monthlyGenPerKw: 120, defaultTariff: 7.5 },
  { id: "rajasthan", name: "Rajasthan", monthlyGenPerKw: 140, defaultTariff: 8.5 },
  { id: "gujarat", name: "Gujarat", monthlyGenPerKw: 135, defaultTariff: 7.5 },
  { id: "maharashtra", name: "Maharashtra", monthlyGenPerKw: 130, defaultTariff: 10.0 },
  { id: "mp", name: "Madhya Pradesh", monthlyGenPerKw: 135, defaultTariff: 7.8 },
  { id: "haryana", name: "Haryana", monthlyGenPerKw: 125, defaultTariff: 7.0 },
  { id: "punjab", name: "Punjab", monthlyGenPerKw: 125, defaultTariff: 7.2 },
  { id: "karnataka", name: "Karnataka", monthlyGenPerKw: 130, defaultTariff: 8.5 },
  { id: "tn", name: "Tamil Nadu", monthlyGenPerKw: 130, defaultTariff: 8.0 },
  { id: "telangana", name: "Telangana", monthlyGenPerKw: 135, defaultTariff: 8.2 },
  { id: "ap", name: "Andhra Pradesh", monthlyGenPerKw: 135, defaultTariff: 8.0 },
  { id: "wb", name: "West Bengal", monthlyGenPerKw: 115, defaultTariff: 8.5 },
  { id: "kerala", name: "Kerala", monthlyGenPerKw: 110, defaultTariff: 7.5 },
];

export type CustomerCategory = "residential" | "commercial" | "industrial";

export const CATEGORY_COST_PER_KW: Record<CustomerCategory, number> = {
  residential: 57000,
  commercial: 49000,
  industrial: 45000,
};

export const CONSTANTS = {
  SPACE_PER_KW_SQFT: 90,
  ANNUAL_DEGRADATION: 0.005, // 0.5% per year
  ANNUAL_TARIFF_INFLATION: 0.03, // 3.0% per year
  GRID_EMISSION_FACTOR: 0.82, // kg CO2 / kWh (CEA Baseline)
  TREE_OFFSET_FACTOR_SAVINGS: 21, // kg CO2 / tree / year
  TREE_OFFSET_FACTOR_CARBON: 20, // kg CO2 / tree / year
  DIESEL_EMISSION_FACTOR: 2.68, // kg CO2 / Litre
  PETROL_EMISSION_FACTOR: 2.31, // kg CO2 / Litre
  LPG_EMISSION_FACTOR: 2.98, // kg CO2 / kg
};

// ── 1. SOLAR SAVINGS CALCULATOR LOGIC ──

export interface SolarSavingsInput {
  method: "bill" | "units" | "roof";
  monthlyBill?: number;
  monthlyUnits?: number;
  roofArea?: number;
  roofUnit?: "sqft" | "sqm";
  roofAvailability?: number; // 0 - 100%
  stateId: string;
  category: CustomerCategory;
  customTariff?: number;
  withSubsidy?: boolean;
}

export interface SolarSavingsResult {
  recommendedCapacity: number; // kW
  rawCapacity: number;
  roofAreaRequiredSqFt: number;
  dailyGen: number;
  monthlyGen: number;
  annualGen: number;
  thirtyYearGen: number;
  monthlySavings: number;
  annualSavings: number;
  thirtyYearSavings: number;
  grossCost: number;
  subsidy: number;
  netInvestment: number;
  paybackYears: number;
  annualRoi: number;
  annualCo2SavedTons: number;
  annualTreesEquivalent: number;
  lifetimeCo2Tons: number;
  cashflow: Array<{ year: number; generation: number; savings: number; cumulativeSavings: number; netWealth: number }>;
}

export function calculateSolarSavings(input: SolarSavingsInput): SolarSavingsResult {
  const state = INDIAN_STATES.find((s) => s.id === input.stateId) || INDIAN_STATES[0];
  const tariff = input.customTariff !== undefined && input.customTariff > 0 ? input.customTariff : state.defaultTariff;
  const costPerKw = CATEGORY_COST_PER_KW[input.category];

  let rawKw = 1;
  let monthlyUnitsDemand = 0;

  if (input.method === "bill") {
    const bill = input.monthlyBill && input.monthlyBill > 0 ? input.monthlyBill : 3000;
    monthlyUnitsDemand = bill / tariff;
    rawKw = monthlyUnitsDemand / state.monthlyGenPerKw;
  } else if (input.method === "units") {
    const units = input.monthlyUnits && input.monthlyUnits > 0 ? input.monthlyUnits : 350;
    monthlyUnitsDemand = units;
    rawKw = units / state.monthlyGenPerKw;
  } else {
    // Roof Area Method
    const area = input.roofArea && input.roofArea > 0 ? input.roofArea : 500;
    const isSqm = input.roofUnit === "sqm";
    const areaSqFt = isSqm ? area * 10.7639 : area;
    const availabilityPct = (input.roofAvailability !== undefined ? input.roofAvailability : 70) / 100;
    const usableAreaSqFt = areaSqFt * availabilityPct;
    rawKw = usableAreaSqFt / CONSTANTS.SPACE_PER_KW_SQFT;
    monthlyUnitsDemand = rawKw * state.monthlyGenPerKw;
  }

  const recommendedCapacity = Math.max(1, Math.ceil(rawKw));
  const roofAreaRequiredSqFt = recommendedCapacity * CONSTANTS.SPACE_PER_KW_SQFT;

  const monthlyGen = recommendedCapacity * state.monthlyGenPerKw;
  const dailyGen = Number((monthlyGen / 30).toFixed(1));
  const annualGen = monthlyGen * 12;

  // 30-Year Compounding Generation with 0.5% degradation
  let thirtyYearGen = 0;
  for (let y = 0; y < 30; y++) {
    thirtyYearGen += annualGen * Math.pow(1 - CONSTANTS.ANNUAL_DEGRADATION, y);
  }

  // Savings
  const effectiveMonthlyUnitsSaved = Math.min(monthlyUnitsDemand, monthlyGen);
  const monthlySavings = Math.round(effectiveMonthlyUnitsSaved * tariff);
  const annualSavings = monthlySavings * 12;

  // 30-Year Cumulative Savings with 3% tariff inflation
  let thirtyYearSavings = 0;
  for (let y = 0; y < 30; y++) {
    thirtyYearSavings += annualSavings * Math.pow(1 + CONSTANTS.ANNUAL_TARIFF_INFLATION, y);
  }

  // PM Surya Ghar Muft Bijli Yojana Subsidy Logic (Residential only)
  let subsidy = 0;
  const isEligibleForSubsidy = input.category === "residential" && (input.withSubsidy ?? true);
  if (isEligibleForSubsidy) {
    const first2KwSubsidy = Math.min(recommendedCapacity, 2) * 30000; // max ₹60,000
    const thirdKwSubsidy = Math.max(0, Math.min(recommendedCapacity - 2, 1)) * 18000; // ₹18,000 for 3rd kW
    subsidy = Math.min(78000, first2KwSubsidy + thirdKwSubsidy);
  }

  const grossCost = recommendedCapacity * costPerKw;
  const netInvestment = Math.max(0, grossCost - subsidy);

  const paybackYears = annualSavings > 0 ? Number((netInvestment / annualSavings).toFixed(1)) : 0;
  const annualRoi = netInvestment > 0 ? Number(((annualSavings / netInvestment) * 100).toFixed(1)) : 0;

  const annualCo2SavedTons = Number(((annualGen * CONSTANTS.GRID_EMISSION_FACTOR) / 1000).toFixed(2));
  const annualTreesEquivalent = Math.round((annualGen * CONSTANTS.GRID_EMISSION_FACTOR) / CONSTANTS.TREE_OFFSET_FACTOR_SAVINGS);
  const lifetimeCo2Tons = Number(((thirtyYearGen * CONSTANTS.GRID_EMISSION_FACTOR) / 1000).toFixed(1));

  // 30-Year Cashflow Timeline
  const cashflow: SolarSavingsResult["cashflow"] = [];
  let cumulativeSavings = 0;
  for (let y = 1; y <= 30; y++) {
    const yearGen = Math.round(annualGen * Math.pow(1 - CONSTANTS.ANNUAL_DEGRADATION, y - 1));
    const yearSavings = Math.round(annualSavings * Math.pow(1 + CONSTANTS.ANNUAL_TARIFF_INFLATION, y - 1));
    cumulativeSavings += yearSavings;
    cashflow.push({
      year: y,
      generation: yearGen,
      savings: yearSavings,
      cumulativeSavings,
      netWealth: cumulativeSavings - netInvestment,
    });
  }

  return {
    recommendedCapacity,
    rawCapacity: Number(rawKw.toFixed(2)),
    roofAreaRequiredSqFt,
    dailyGen,
    monthlyGen: Math.round(monthlyGen),
    annualGen: Math.round(annualGen),
    thirtyYearGen: Math.round(thirtyYearGen),
    monthlySavings,
    annualSavings,
    thirtyYearSavings: Math.round(thirtyYearSavings),
    grossCost,
    subsidy,
    netInvestment,
    paybackYears,
    annualRoi,
    annualCo2SavedTons,
    annualTreesEquivalent,
    lifetimeCo2Tons,
    cashflow,
  };
}

// ── 2. SOLAR ROI CALCULATOR LOGIC ──

export interface SolarRoiInput {
  systemCost: number;       // ₹0 - ₹2,50,00,000 | Default ₹5,00,000
  systemCapacityKw: number; // 1 - 1000 kW | Default 10 kW
  currentRate: number;      // ₹1 - ₹25 | Default ₹8
  subsidyAmount: number;    // ₹0 - 40% of cost | Default ₹78,000
  monthlyBill: number;      // ₹0 - ₹35,00,000 | Default ₹15,000
  annualMaintenance: number;// Default ₹5,000
}

export interface SolarRoiResult {
  netInvestment: number;
  annualGeneration: number;
  grossAnnualSavings: number;
  cappedAnnualSavings: number;
  annualNetBenefit: number;
  paybackYears: number;
  roiPercent: number;
  lifetimeProfit25: number;
  cashflow: Array<{ year: number; netBenefit: number; balance: number }>;
}

export function calculateSolarRoi(input: SolarRoiInput): SolarRoiResult {
  const netInvestment = Math.max(0, input.systemCost - input.subsidyAmount);
  // ~4 peak sunshine hours average per day
  const annualGeneration = input.systemCapacityKw * 4 * 365;
  const grossAnnualSavings = annualGeneration * input.currentRate;
  const maxAllowableSavings = input.monthlyBill * 12;
  const cappedAnnualSavings = maxAllowableSavings > 0 ? Math.min(grossAnnualSavings, maxAllowableSavings) : grossAnnualSavings;
  const annualNetBenefit = Math.max(0, cappedAnnualSavings - input.annualMaintenance);

  const paybackYears = annualNetBenefit > 0 ? Number((netInvestment / annualNetBenefit).toFixed(1)) : 0;
  const roiPercent = netInvestment > 0 ? Number(((annualNetBenefit / netInvestment) * 100).toFixed(1)) : 0;
  const lifetimeProfit25 = (annualNetBenefit * 25) - netInvestment;

  const cashflow: SolarRoiResult["cashflow"] = [
    { year: 0, netBenefit: -netInvestment, balance: -netInvestment }
  ];

  let currentBalance = -netInvestment;
  for (let year = 1; year <= 25; year++) {
    currentBalance += annualNetBenefit;
    cashflow.push({
      year,
      netBenefit: annualNetBenefit,
      balance: currentBalance,
    });
  }

  return {
    netInvestment,
    annualGeneration: Math.round(annualGeneration),
    grossAnnualSavings: Math.round(grossAnnualSavings),
    cappedAnnualSavings: Math.round(cappedAnnualSavings),
    annualNetBenefit: Math.round(annualNetBenefit),
    paybackYears,
    roiPercent,
    lifetimeProfit25: Math.round(lifetimeProfit25),
    cashflow,
  };
}

// ── 3. CARBON FOOTPRINT CALCULATOR LOGIC ──

export interface CarbonFootprintInput {
  electricityKwh: number; // per month (0 - 1,00,000 | default 5,000)
  dieselLiters: number;   // per month (0 - 10,000 | default 500)
  petrolLiters: number;   // per month (0 - 5,000 | default 200)
  lpgKg: number;          // per month (0 - 2,000 | default 100)
  employeesCount: number; // staff (1 - 1,000 | default 50)
}

export interface CarbonFootprintResult {
  electricityCo2Tons: number;
  dieselCo2Tons: number;
  petrolCo2Tons: number;
  lpgCo2Tons: number;
  totalAnnualCo2Tons: number;
  emissionsPerEmployee: number;
  treesNeeded: number;
  esgScore: number;
  esgGrade: string;
  breakdown: Array<{ name: string; tons: number; percentage: number; color: string }>;
}

export function calculateCarbonFootprint(input: CarbonFootprintInput): CarbonFootprintResult {
  const electricityCo2Tons = (input.electricityKwh * CONSTANTS.GRID_EMISSION_FACTOR * 12) / 1000;
  const dieselCo2Tons = (input.dieselLiters * CONSTANTS.DIESEL_EMISSION_FACTOR * 12) / 1000;
  const petrolCo2Tons = (input.petrolLiters * CONSTANTS.PETROL_EMISSION_FACTOR * 12) / 1000;
  const lpgCo2Tons = (input.lpgKg * CONSTANTS.LPG_EMISSION_FACTOR * 12) / 1000;

  const totalAnnualCo2Tons = electricityCo2Tons + dieselCo2Tons + petrolCo2Tons + lpgCo2Tons;
  const emissionsPerEmployee = input.employeesCount > 0 ? totalAnnualCo2Tons / input.employeesCount : 0;
  const treesNeeded = Math.round((totalAnnualCo2Tons * 1000) / CONSTANTS.TREE_OFFSET_FACTOR_CARBON);

  const rawEsg = 100 - (emissionsPerEmployee * 10);
  const esgScore = Math.max(0, Math.min(100, Math.round(rawEsg)));

  let esgGrade = "Grade C - Developing";
  if (esgScore > 80) {
    esgGrade = "Grade A - Leader";
  } else if (esgScore > 60) {
    esgGrade = "Grade B - Strategic";
  }

  const breakdown = [
    { name: "Grid Electricity", tons: Number(electricityCo2Tons.toFixed(2)), percentage: totalAnnualCo2Tons > 0 ? Math.round((electricityCo2Tons / totalAnnualCo2Tons) * 100) : 0, color: "#00F2C2" },
    { name: "Diesel Fuel", tons: Number(dieselCo2Tons.toFixed(2)), percentage: totalAnnualCo2Tons > 0 ? Math.round((dieselCo2Tons / totalAnnualCo2Tons) * 100) : 0, color: "#FFB020" },
    { name: "Petrol Fleet", tons: Number(petrolCo2Tons.toFixed(2)), percentage: totalAnnualCo2Tons > 0 ? Math.round((petrolCo2Tons / totalAnnualCo2Tons) * 100) : 0, color: "#3B82F6" },
    { name: "LPG & Heating", tons: Number(lpgCo2Tons.toFixed(2)), percentage: totalAnnualCo2Tons > 0 ? Math.round((lpgCo2Tons / totalAnnualCo2Tons) * 100) : 0, color: "#EC4899" },
  ];

  return {
    electricityCo2Tons: Number(electricityCo2Tons.toFixed(2)),
    dieselCo2Tons: Number(dieselCo2Tons.toFixed(2)),
    petrolCo2Tons: Number(petrolCo2Tons.toFixed(2)),
    lpgCo2Tons: Number(lpgCo2Tons.toFixed(2)),
    totalAnnualCo2Tons: Number(totalAnnualCo2Tons.toFixed(2)),
    emissionsPerEmployee: Number(emissionsPerEmployee.toFixed(2)),
    treesNeeded,
    esgScore,
    esgGrade,
    breakdown,
  };
}
