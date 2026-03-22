import { CountryCode, CurrencyCode, UnitSystem, WorldContext, MaterialSlug } from "./types";
import { REGIONAL_MULTIPLIERS, BASE_RATES_USD } from "./regional-multipliers";

export const FALLBACK_CONTEXT: WorldContext = {
  country: "IN",
  currency: "INR",
  unit_system: "metric",
  language: "en-US",
  region: "Asia",
  city: "Bangalore"
};

export const mapToCurrency = (country: CountryCode): CurrencyCode => {
  const map: Record<string, CurrencyCode> = {
    "IN": "INR", "US": "USD", "AE": "AED", "GB": "GBP", 
    "NG": "NGN", "SA": "SAR", "AU": "AUD", "ZA": "ZAR",
    "DE": "EUR"
  };
  return map[country] || "USD";
};

export const mapToUnits = (country: CountryCode): UnitSystem => {
  if (["US", "MM", "LR"].includes(country)) return "imperial";
  if (country === "GB") return "mixed";
  return "metric";
};

/**
 * World Awareness Engine
 * Step 1: Detects from IP via ipapi.co (free tier)
 * Step 2: Caches in localStorage for 24h
 */
export async function detectWorldContext(): Promise<WorldContext> {
  if (typeof window === "undefined") return FALLBACK_CONTEXT;
  
  const cachedStr = localStorage.getItem("buildcalcpro_context");
  if (cachedStr) {
    try {
      const cached = JSON.parse(cachedStr) as { timestamp?: number; data?: WorldContext };
      if (cached.timestamp && cached.data && Date.now() - cached.timestamp < 86400000) {
        return cached.data;
      }
    } catch {
      localStorage.removeItem("buildcalcpro_context");
    }
  }

  try {
    const res = await fetch("/api/detect-location", { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Location detection failed with status ${res.status}`);
    }
    const data = (await res.json()) as {
      country?: string;
      currency?: string;
      unitSystem?: UnitSystem;
      region?: string;
    };
    
    const context: WorldContext = {
      country: data.country || "IN",
      currency: (data.currency as CurrencyCode) || mapToCurrency(data.country || "IN"),
      unit_system: data.unitSystem || mapToUnits(data.country || "IN"),
      language: navigator.language,
      region: data.region || FALLBACK_CONTEXT.region,
      city: FALLBACK_CONTEXT.city,
    };

    localStorage.setItem("buildcalcpro_context", JSON.stringify({
      timestamp: Date.now(),
      data: context
    }));

    return context;
  } catch (err) {
    console.warn("World awareness engine fell back to defaults:", err);
    return FALLBACK_CONTEXT;
  }
}

/**
 * Resolves live material rates based on the 3-layer system
 * Layer 1: Base USD rates
 * Layer 2: Regional multipliers applied (fallback to exchange rates)
 * Layer 3: Crowdsourced DB overrides (coming soon)
 */
export async function resolveRate(material: MaterialSlug, context: WorldContext): Promise<{ rate: number, source: string, cache_date?: string }> {
  const isOnline = typeof navigator !== "undefined" ? navigator.onLine : true;
  const cacheKey = `rates_${context.country}`;
  
  if (typeof window !== "undefined") {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      const cacheAgeHours = (Date.now() - parsed.timestamp) / 3600000;
      
      // Return cached if offline OR cache is less than 24h old
      if (!isOnline || cacheAgeHours <= 24) {
        return {
          rate: parsed.rates[material] || (BASE_RATES_USD[material]! * (REGIONAL_MULTIPLIERS[context.country]?.[material] || 1)),
          source: !isOnline ? "cached_offline" : "cached",
          cache_date: new Date(parsed.timestamp).toLocaleDateString()
        };
      }
    }
  }

  // Live calculation (Mocking exchange rate API for v1)
  // In v2, we fetch api.exchangerate-api.com/v4/latest/USD
  const EXCHANGE_RATES: Record<string, number> = {
    INR: 83.0, USD: 1.0, AED: 3.67, GBP: 0.79, NGN: 1500, SAR: 3.75, AUD: 1.5, ZAR: 19.0, EUR: 0.92
  };
  
  const fxRate = EXCHANGE_RATES[context.currency] || 1;
  const baseUsd = BASE_RATES_USD[material] || 0;
  const regionalMultiplier = REGIONAL_MULTIPLIERS[context.country]?.[material] || 1;
  
  const finalRate = baseUsd * fxRate * regionalMultiplier;

  if (typeof window !== "undefined") {
    // Save to cache
    const existing = localStorage.getItem(cacheKey) ? JSON.parse(localStorage.getItem(cacheKey)!) : { timestamp: Date.now(), rates: {} };
    existing.rates[material] = finalRate;
    existing.timestamp = Date.now();
    localStorage.setItem(cacheKey, JSON.stringify(existing));
  }

  return { rate: finalRate, source: "live", cache_date: new Date().toLocaleDateString() };
}
