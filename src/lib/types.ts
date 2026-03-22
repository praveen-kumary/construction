export type CountryCode = "IN" | "US" | "AE" | "GB" | "NG" | "SA" | "AU" | "ZA" | "KE" | "DE" | string;
export type CurrencyCode = "INR" | "USD" | "AED" | "GBP" | "NGN" | "SAR" | "AUD" | "ZAR" | "KES" | "EUR" | string;
export type UnitSystem = "metric" | "imperial" | "mixed";
export type MaterialSlug = "cement" | "steel" | "sand" | "aggregate" | "labor" | "brick";

export type WorldContext = {
  country: CountryCode;
  currency: CurrencyCode;
  unit_system: UnitSystem;
  language: string;
  region: string;
  city?: string;
};

export type CalcCategory = "concrete" | "brickwork" | "steel_rcc" | "plastering" | "flooring" | "roofing" | "earthwork" | "painting" | "cost_estimator" | "site_survey" | "plumbing" | "electrical" | "hvac" | "structural";

export type Standard = {
  code: string;
  version: string;
  country: CountryCode;
  category: CalcCategory;
  effective_date: string;
  supersedes?: string;
  is_latest: boolean;
  download_url?: string;
  changelog?: string;
};
