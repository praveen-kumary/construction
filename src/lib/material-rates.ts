/* ═══════════════════════════════════════════════════════════════
   FILE: material-rates.ts
   TYPE: NEW — Safe to add, touches nothing existing
   PURPOSE: 2025 verified material rates for 7 countries + cities
   ═══════════════════════════════════════════════════════════════ */

import { MarketCode } from './global-config';

export type CityRates = Record<string, number>;

export type MarketRates = {
  lastUpdated: string;
  source: string;
  [materialKey: string]: CityRates | string;
};

export const MATERIAL_RATES_2025: Record<string, MarketRates> = {
  IN: {
    lastUpdated: '2025-01',
    source: 'CPWD DSR 2024 + Market Survey',
    cement_per_bag_50kg: {
      bangalore: 420, mumbai: 450, delhi: 400,
      chennai: 410, hyderabad: 395, pune: 415,
      kolkata: 380, tier2: 360,
    },
    steel_tmt_per_kg: {
      bangalore: 59, mumbai: 61, delhi: 57,
      chennai: 58, hyderabad: 57, pune: 59,
      kolkata: 56, tier2: 55,
    },
    sand_per_m3: {
      bangalore: 2000, mumbai: 2400, delhi: 1800,
      chennai: 1900, hyderabad: 1800, pune: 2100,
      kolkata: 1600, tier2: 1500,
    },
    aggregate_20mm_per_m3: {
      bangalore: 1800, mumbai: 2200, delhi: 1600,
      chennai: 1700, hyderabad: 1650, pune: 1900,
      kolkata: 1500, tier2: 1400,
    },
    brick_per_thousand: {
      bangalore: 7500, mumbai: 8500, delhi: 6500,
      chennai: 7000, hyderabad: 6800, pune: 7200,
      kolkata: 5500, tier2: 5000,
    },
    ready_mix_m20_per_m3: {
      bangalore: 5800, mumbai: 6500, delhi: 5500,
      chennai: 5600, hyderabad: 5400, pune: 5900,
      kolkata: 5200, tier2: 4800,
    },
    construction_per_sqft: {
      bangalore: 2000, mumbai: 2700, delhi: 2400,
      chennai: 1900, hyderabad: 1850, pune: 2100,
      kolkata: 1700, tier2: 1500,
    },
    labour_mason_per_day: {
      bangalore: 800, mumbai: 1000, delhi: 900,
      chennai: 750, hyderabad: 750, pune: 850,
      kolkata: 650, tier2: 550,
    },
  },

  US: {
    lastUpdated: '2025-01',
    source: 'RSMeans 2024 + HomeAdvisor',
    cement_per_bag_94lb: {
      national: 12, nyc: 16, la: 14,
      chicago: 13, texas: 11, florida: 12,
    },
    steel_rebar_per_lb: {
      national: 0.55, nyc: 0.70, la: 0.65,
      chicago: 0.58, texas: 0.52, florida: 0.56,
    },
    sand_per_yd3: {
      national: 25, nyc: 40, la: 35,
      chicago: 28, texas: 22, florida: 26,
    },
    gravel_per_yd3: {
      national: 30, nyc: 48, la: 42,
      chicago: 33, texas: 27, florida: 31,
    },
    ready_mix_per_yd3: {
      national: 155, nyc: 220, la: 185,
      chicago: 165, texas: 140, florida: 155,
    },
    construction_per_sqft: {
      national: 175, nyc: 350, la: 280,
      chicago: 210, texas: 155, florida: 175,
    },
    lumber_per_board_ft: {
      national: 0.90, nyc: 1.20, la: 1.10,
      chicago: 0.95, texas: 0.85, florida: 0.90,
    },
    drywall_per_sheet: {
      national: 15, nyc: 22, la: 19,
      chicago: 17, texas: 14, florida: 15,
    },
    asphalt_per_ton: {
      national: 80, nyc: 110, la: 95,
      chicago: 85, texas: 75, florida: 82,
    },
  },

  GB: {
    lastUpdated: '2025-01',
    source: 'BCIS 2024 + Builders Merchant Federation',
    cement_per_bag_25kg: {
      national: 8, london: 11, south: 9,
      north: 7, scotland: 7,
    },
    steel_rebar_per_tonne: {
      national: 680, london: 780, south: 720,
      north: 650, scotland: 640,
    },
    sand_per_m3: {
      national: 35, london: 55, south: 42,
      north: 30, scotland: 28,
    },
    ready_mix_per_m3: {
      national: 120, london: 160, south: 135,
      north: 108, scotland: 105,
    },
    construction_per_m2: {
      national: 1800, london: 3200, south: 2200,
      north: 1500, scotland: 1450,
    },
    brick_per_thousand: {
      national: 450, london: 620, south: 500,
      north: 400, scotland: 390,
    },
  },

  AE: {
    lastUpdated: '2025-01',
    source: 'UAE Tenders + Market Survey',
    cement_per_bag_50kg: {
      dubai: 22, abudhabi: 21, sharjah: 19,
    },
    steel_per_tonne: {
      dubai: 2800, abudhabi: 2750, sharjah: 2650,
    },
    ready_mix_per_m3: {
      dubai: 350, abudhabi: 330, sharjah: 300,
    },
    construction_per_sqft: {
      dubai: 300, abudhabi: 280, sharjah: 220,
    },
  },

  AU: {
    lastUpdated: '2025-01',
    source: 'Rawlinsons 2024 + HIA',
    cement_per_bag_20kg: {
      national: 9, sydney: 11, melbourne: 11,
      brisbane: 9, perth: 10,
    },
    steel_per_tonne: {
      national: 1200, sydney: 1380, melbourne: 1350,
      brisbane: 1180, perth: 1220,
    },
    ready_mix_per_m3: {
      national: 280, sydney: 360, melbourne: 340,
      brisbane: 290, perth: 300,
    },
    construction_per_m2: {
      national: 2200, sydney: 3500, melbourne: 3200,
      brisbane: 2600, perth: 2800,
    },
  },

  CA: {
    lastUpdated: '2025-01',
    source: 'RSMeans Canada 2024',
    cement_per_bag_40kg: {
      national: 14, toronto: 17, vancouver: 18,
      alberta: 15,
    },
    steel_per_tonne: {
      national: 1400, toronto: 1600, vancouver: 1650,
      alberta: 1450,
    },
    ready_mix_per_m3: {
      national: 200, toronto: 260, vancouver: 275,
      alberta: 215,
    },
    construction_per_sqft: {
      national: 200, toronto: 350, vancouver: 380,
      alberta: 240,
    },
    lumber_per_board_ft: {
      national: 0.95, toronto: 1.15, vancouver: 1.10,
      alberta: 0.90,
    },
  },

  DE: {
    lastUpdated: '2025-01',
    source: 'BKI Baukosten 2024',
    cement_per_bag_25kg: {
      national: 7, munich: 9, berlin: 8, hamburg: 8,
    },
    steel_per_tonne: {
      national: 720, munich: 800, berlin: 760, hamburg: 740,
    },
    ready_mix_per_m3: {
      national: 130, munich: 160, berlin: 145, hamburg: 140,
    },
    construction_per_m2: {
      national: 2000, munich: 3200, berlin: 2600, hamburg: 2500,
    },
  },
};

// ─────────────────────────────────────────────────────────────
// HELPER: Get a specific material rate for a market + region
// ─────────────────────────────────────────────────────────────

export function getMaterialRate(
  market: MarketCode,
  material: string,
  region?: string
): number | null {
  const marketRates = MATERIAL_RATES_2025[market];
  if (!marketRates) return null;

  const materialRates = marketRates[material];
  if (!materialRates || typeof materialRates === 'string') return null;

  if (region && (materialRates as CityRates)[region] !== undefined) {
    return (materialRates as CityRates)[region];
  }

  // Fallback: first region or 'national'
  const rates = materialRates as CityRates;
  return rates['national'] ?? rates[Object.keys(rates)[0]] ?? null;
}
