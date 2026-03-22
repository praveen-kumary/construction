/* ═══════════════════════════════════════════════════════════════
   FILE: global-config.ts
   TYPE: NEW — Safe to add, touches nothing existing
   PURPOSE: Master config driving markets, standards, unit conversions
   ═══════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────
// 1A — TYPE EXPORTS
// ─────────────────────────────────────────────────────────────

export type MarketCode = 'IN' | 'US' | 'GB' | 'AE' | 'AU' | 'CA' | 'DE' | 'ROW';
export type StandardCode = 'IS' | 'ACI' | 'Eurocode' | 'AS' | 'CSA';
export type GlobalUnitSystem = 'metric' | 'imperial' | 'both';

export type MarketRegion = {
  id: string;
  name: string;
  multiplier: number;
};

export type MarketDef = {
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  unitSystem: GlobalUnitSystem;
  defaultStandard: StandardCode;
  cementBagKg: number;
  concreteGradeSystem: string;
  steelGradeSystem: string;
  languages: string[];
  regions: MarketRegion[];
};

export type ConcreteGrade = { label: string; fck: number };
export type SteelGrade = { label: string; fy: number };

export type StandardDef = {
  code: string;
  name: string;
  concreteDesign: string;
  steelRebar: string;
  loads: string;
  masonry?: string;
  plaster?: string;
  markets: MarketCode[];
  concreteGrades: ConcreteGrade[];
  steelGrades: SteelGrade[];
};

// ─────────────────────────────────────────────────────────────
// 1B — MARKET DEFINITIONS
// ─────────────────────────────────────────────────────────────

export const MARKETS: Record<MarketCode, MarketDef> = {
  IN: {
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    unitSystem: 'metric',
    defaultStandard: 'IS',
    cementBagKg: 50,
    concreteGradeSystem: 'M-grade',
    steelGradeSystem: 'Fe-grade',
    languages: ['en', 'hi'],
    regions: [
      { id: 'bangalore', name: 'Bangalore', multiplier: 1.15 },
      { id: 'mumbai', name: 'Mumbai', multiplier: 1.35 },
      { id: 'delhi', name: 'Delhi', multiplier: 1.20 },
      { id: 'chennai', name: 'Chennai', multiplier: 1.10 },
      { id: 'hyderabad', name: 'Hyderabad', multiplier: 1.08 },
      { id: 'pune', name: 'Pune', multiplier: 1.12 },
      { id: 'kolkata', name: 'Kolkata', multiplier: 0.95 },
      { id: 'tier2', name: 'Other', multiplier: 0.85 },
    ],
  },
  US: {
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    unitSystem: 'imperial',
    defaultStandard: 'ACI',
    cementBagKg: 42.6,
    concreteGradeSystem: 'psi',
    steelGradeSystem: 'Grade',
    languages: ['en', 'es'],
    regions: [
      { id: 'national', name: 'National Avg', multiplier: 1.0 },
      { id: 'nyc', name: 'New York', multiplier: 1.45 },
      { id: 'la', name: 'Los Angeles', multiplier: 1.30 },
      { id: 'chicago', name: 'Chicago', multiplier: 1.15 },
      { id: 'texas', name: 'Texas', multiplier: 0.95 },
      { id: 'florida', name: 'Florida', multiplier: 1.05 },
    ],
  },
  GB: {
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    unitSystem: 'metric',
    defaultStandard: 'Eurocode',
    cementBagKg: 25,
    concreteGradeSystem: 'C-grade',
    steelGradeSystem: 'B-grade',
    languages: ['en'],
    regions: [
      { id: 'national', name: 'National Avg', multiplier: 1.0 },
      { id: 'london', name: 'London', multiplier: 1.40 },
      { id: 'south', name: 'South England', multiplier: 1.15 },
      { id: 'north', name: 'North England', multiplier: 0.90 },
      { id: 'scotland', name: 'Scotland', multiplier: 0.88 },
    ],
  },
  AE: {
    name: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'AED',
    unitSystem: 'metric',
    defaultStandard: 'Eurocode',
    cementBagKg: 50,
    concreteGradeSystem: 'C-grade',
    steelGradeSystem: 'B-grade',
    languages: ['en', 'ar'],
    regions: [
      { id: 'dubai', name: 'Dubai', multiplier: 1.20 },
      { id: 'abudhabi', name: 'Abu Dhabi', multiplier: 1.15 },
      { id: 'sharjah', name: 'Sharjah', multiplier: 0.90 },
    ],
  },
  AU: {
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    unitSystem: 'metric',
    defaultStandard: 'AS',
    cementBagKg: 20,
    concreteGradeSystem: 'N-grade',
    steelGradeSystem: 'N-grade',
    languages: ['en'],
    regions: [
      { id: 'national', name: 'National Avg', multiplier: 1.0 },
      { id: 'sydney', name: 'Sydney', multiplier: 1.30 },
      { id: 'melbourne', name: 'Melbourne', multiplier: 1.25 },
      { id: 'brisbane', name: 'Brisbane', multiplier: 1.10 },
      { id: 'perth', name: 'Perth', multiplier: 1.05 },
    ],
  },
  CA: {
    name: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'C$',
    unitSystem: 'both',
    defaultStandard: 'CSA',
    cementBagKg: 40,
    concreteGradeSystem: 'MPa',
    steelGradeSystem: 'Grade',
    languages: ['en', 'fr'],
    regions: [
      { id: 'national', name: 'National Avg', multiplier: 1.0 },
      { id: 'toronto', name: 'Toronto', multiplier: 1.30 },
      { id: 'vancouver', name: 'Vancouver', multiplier: 1.35 },
      { id: 'alberta', name: 'Alberta', multiplier: 1.10 },
    ],
  },
  DE: {
    name: 'Germany',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    unitSystem: 'metric',
    defaultStandard: 'Eurocode',
    cementBagKg: 25,
    concreteGradeSystem: 'C-grade',
    steelGradeSystem: 'B-grade',
    languages: ['de', 'en'],
    regions: [
      { id: 'national', name: 'National Avg', multiplier: 1.0 },
      { id: 'munich', name: 'Munich', multiplier: 1.25 },
      { id: 'berlin', name: 'Berlin', multiplier: 1.10 },
      { id: 'hamburg', name: 'Hamburg', multiplier: 1.15 },
    ],
  },
  ROW: {
    name: 'Rest of World',
    flag: '🌍',
    currency: 'USD',
    currencySymbol: '$',
    unitSystem: 'metric',
    defaultStandard: 'Eurocode',
    cementBagKg: 50,
    concreteGradeSystem: 'C-grade',
    steelGradeSystem: 'B-grade',
    languages: ['en'],
    regions: [
      { id: 'global', name: 'Global Avg', multiplier: 1.0 },
    ],
  },
};

// ─────────────────────────────────────────────────────────────
// 1C — STANDARDS DEFINITIONS
// ─────────────────────────────────────────────────────────────

export const STANDARDS: Record<StandardCode, StandardDef> = {
  IS: {
    code: 'IS',
    name: 'Indian Standard',
    concreteDesign: 'IS 456:2000',
    steelRebar: 'IS 1786:2008',
    loads: 'IS 875 Parts 1-5',
    masonry: 'IS 2212',
    plaster: 'IS 1661',
    markets: ['IN'],
    concreteGrades: [
      { label: 'M10', fck: 10 },
      { label: 'M15', fck: 15 },
      { label: 'M20', fck: 20 },
      { label: 'M25', fck: 25 },
      { label: 'M30', fck: 30 },
      { label: 'M35', fck: 35 },
      { label: 'M40', fck: 40 },
    ],
    steelGrades: [
      { label: 'Fe250', fy: 250 },
      { label: 'Fe415', fy: 415 },
      { label: 'Fe500', fy: 500 },
      { label: 'Fe550', fy: 550 },
    ],
  },
  ACI: {
    code: 'ACI',
    name: 'American Concrete Institute',
    concreteDesign: 'ACI 318-19',
    steelRebar: 'ASTM A615',
    loads: 'ASCE 7-22',
    masonry: 'ACI 530',
    plaster: 'ASTM C926',
    markets: ['US', 'CA'],
    concreteGrades: [
      { label: '2500 psi', fck: 17.2 },
      { label: '3000 psi', fck: 20.7 },
      { label: '4000 psi', fck: 27.6 },
      { label: '5000 psi', fck: 34.5 },
      { label: '6000 psi', fck: 41.4 },
    ],
    steelGrades: [
      { label: 'Grade 40', fy: 276 },
      { label: 'Grade 60', fy: 414 },
      { label: 'Grade 75', fy: 517 },
      { label: 'Grade 80', fy: 552 },
    ],
  },
  Eurocode: {
    code: 'Eurocode',
    name: 'Eurocode',
    concreteDesign: 'EN 1992-1-1 (EC2)',
    steelRebar: 'EN 10080 / BS 4449',
    loads: 'EN 1991-1-1 (EC1)',
    masonry: 'EN 1996-1-1 (EC6)',
    plaster: 'EN 998-1',
    markets: ['GB', 'DE', 'AE', 'ROW'],
    concreteGrades: [
      { label: 'C16/20', fck: 16 },
      { label: 'C20/25', fck: 20 },
      { label: 'C25/30', fck: 25 },
      { label: 'C30/37', fck: 30 },
      { label: 'C35/45', fck: 35 },
      { label: 'C40/50', fck: 40 },
    ],
    steelGrades: [
      { label: 'B500A', fy: 500 },
      { label: 'B500B', fy: 500 },
      { label: 'B500C', fy: 500 },
    ],
  },
  AS: {
    code: 'AS',
    name: 'Australian Standard',
    concreteDesign: 'AS 3600-2018',
    steelRebar: 'AS/NZS 4671',
    loads: 'AS 1170',
    masonry: 'AS 3700',
    plaster: 'AS 2589',
    markets: ['AU'],
    concreteGrades: [
      { label: 'N20', fck: 20 },
      { label: 'N25', fck: 25 },
      { label: 'N32', fck: 32 },
      { label: 'N40', fck: 40 },
      { label: 'N50', fck: 50 },
    ],
    steelGrades: [
      { label: '250N', fy: 250 },
      { label: '500N', fy: 500 },
      { label: '500E', fy: 500 },
    ],
  },
  CSA: {
    code: 'CSA',
    name: 'Canadian Standard',
    concreteDesign: 'CSA A23.3-19',
    steelRebar: 'CSA G30.18',
    loads: 'NBC Canada 2020',
    markets: ['CA'],
    concreteGrades: [
      { label: '20 MPa', fck: 20 },
      { label: '25 MPa', fck: 25 },
      { label: '30 MPa', fck: 30 },
      { label: '35 MPa', fck: 35 },
    ],
    steelGrades: [
      { label: '400R', fy: 400 },
      { label: '400W', fy: 400 },
      { label: '500R', fy: 500 },
    ],
  },
};

// ─────────────────────────────────────────────────────────────
// 1D — UNIT CONVERSION UTILITIES
// ─────────────────────────────────────────────────────────────

export const UNIT_CONVERSIONS = {
  // Length
  m_to_ft:      (v: number) => v * 3.28084,
  ft_to_m:      (v: number) => v / 3.28084,
  mm_to_in:     (v: number) => v * 0.0393701,
  in_to_mm:     (v: number) => v / 0.0393701,
  m_to_in:      (v: number) => v * 39.3701,
  in_to_m:      (v: number) => v / 39.3701,

  // Volume
  m3_to_yd3:    (v: number) => v * 1.30795,
  yd3_to_m3:    (v: number) => v / 1.30795,
  m3_to_ft3:    (v: number) => v * 35.3147,
  ft3_to_m3:    (v: number) => v / 35.3147,
  liter_to_gal: (v: number) => v * 0.264172,
  gal_to_liter: (v: number) => v / 0.264172,

  // Weight/Mass
  kg_to_lb:     (v: number) => v * 2.20462,
  lb_to_kg:     (v: number) => v / 2.20462,
  tonne_to_ton: (v: number) => v * 1.10231,   // metric → short ton
  ton_to_tonne: (v: number) => v / 1.10231,

  // Area
  m2_to_ft2:    (v: number) => v * 10.7639,
  ft2_to_m2:    (v: number) => v / 10.7639,

  // Pressure
  mpa_to_psi:   (v: number) => v * 145.038,
  psi_to_mpa:   (v: number) => v / 145.038,

  // Temperature
  c_to_f:       (v: number) => v * 9 / 5 + 32,
  f_to_c:       (v: number) => (v - 32) * 5 / 9,
};

// ─────────────────────────────────────────────────────────────
// 1E — HELPER: Map ISO country code → MarketCode
// ─────────────────────────────────────────────────────────────

const ISO_TO_MARKET: Record<string, MarketCode> = {
  IN: 'IN', US: 'US', GB: 'GB', AE: 'AE', AU: 'AU', CA: 'CA', DE: 'DE',
  // Additional mappings
  AT: 'DE', CH: 'DE',   // Austria, Switzerland → DE/Eurocode
  FR: 'ROW', ES: 'ROW', IT: 'ROW', NL: 'ROW', BE: 'ROW',
  NZ: 'AU',              // New Zealand → Australian standards
  IE: 'GB',              // Ireland → UK standards
  SG: 'ROW', MY: 'ROW', PH: 'ROW', TH: 'ROW',
  NG: 'ROW', ZA: 'ROW', KE: 'ROW', SA: 'AE',
};

export function isoToMarket(iso: string): MarketCode {
  return ISO_TO_MARKET[iso?.toUpperCase()] || 'ROW';
}

// ─────────────────────────────────────────────────────────────
// 1F — HELPER: Format currency per market
// ─────────────────────────────────────────────────────────────

export function formatCurrency(amount: number, market: MarketCode): string {
  const m = MARKETS[market];
  const localeMap: Record<MarketCode, string> = {
    IN: 'en-IN', US: 'en-US', GB: 'en-GB', AE: 'en-AE',
    AU: 'en-AU', CA: 'en-CA', DE: 'de-DE', ROW: 'en-US',
  };
  try {
    return new Intl.NumberFormat(localeMap[market], {
      style: 'currency',
      currency: m.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${m.currencySymbol}${amount.toLocaleString()}`;
  }
}

// ─────────────────────────────────────────────────────────────
// 1G — HELPER: Get standard for a market
// ─────────────────────────────────────────────────────────────

export function getStandardsForMarket(market: MarketCode): StandardCode[] {
  return (Object.keys(STANDARDS) as StandardCode[]).filter(
    code => STANDARDS[code].markets.includes(market)
  );
}

export function getDefaultStandard(market: MarketCode): StandardCode {
  return MARKETS[market].defaultStandard;
}

// ─────────────────────────────────────────────────────────────
// 1H — HELPER: Cement bag display per market
// ─────────────────────────────────────────────────────────────

export function formatCementBags(totalKg: number, market: MarketCode): { bags: number; label: string } {
  const m = MARKETS[market];
  const bags = Math.ceil(totalKg / m.cementBagKg);

  if (market === 'US') {
    const lbPerBag = Math.round(m.cementBagKg * 2.20462);
    return { bags, label: `${bags} sacks (${lbPerBag} lb each)` };
  }
  return { bags, label: `${bags} bags (${m.cementBagKg} kg each)` };
}
