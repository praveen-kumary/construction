import { CountryCode, MaterialSlug } from "./types";

export type Multipliers = Record<MaterialSlug, number>;

export const REGIONAL_MULTIPLIERS: Record<CountryCode, Multipliers> = {
  IN: { cement: 1.00, steel: 0.95, sand: 1.00, labor: 0.40, aggregate: 1.00, brick: 1.00 },
  AE: { cement: 1.80, steel: 1.60, sand: 2.10, labor: 1.20, aggregate: 1.70, brick: 1.80 },
  US: { cement: 2.20, steel: 2.00, sand: 1.80, labor: 4.50, aggregate: 1.90, brick: 2.50 },
  GB: { cement: 2.00, steel: 1.90, sand: 1.70, labor: 3.80, aggregate: 1.80, brick: 2.20 },
  NG: { cement: 0.90, steel: 1.10, sand: 0.80, labor: 0.25, aggregate: 0.85, brick: 0.70 },
  SA: { cement: 1.50, steel: 1.40, sand: 1.60, labor: 1.00, aggregate: 1.50, brick: 1.40 },
  AU: { cement: 2.10, steel: 1.80, sand: 1.90, labor: 4.20, aggregate: 2.00, brick: 2.10 },
  ZA: { cement: 1.20, steel: 1.15, sand: 1.10, labor: 0.60, aggregate: 1.10, brick: 1.15 },
  KE: { cement: 1.30, steel: 1.25, sand: 1.20, labor: 0.45, aggregate: 1.20, brick: 1.25 },
  DE: { cement: 1.90, steel: 1.85, sand: 1.70, labor: 3.50, aggregate: 1.80, brick: 2.00 },
};

// Base rates in USD for reference globally (Fallback Layer 1)
export const BASE_RATES_USD: Partial<Record<MaterialSlug, number>> = {
  cement: 4.50,    // per 50kg bag
  steel: 0.85,     // per kg
  sand: 0.30,      // per cft
  aggregate: 0.35, // per cft
  brick: 0.12,     // per unit
  labor: 2.50,     // per sqft
};
