/* GlobalConfigProvider.tsx
   Provides market, units, standards, and rate helpers for the app shell and calculators.
   Dependencies: WorldProvider, global-config, material-rates. */

'use client';

import React, { createContext, useCallback, useMemo, useSyncExternalStore } from 'react';
import {
  type MarketCode,
  type StandardCode,
  MARKETS,
  STANDARDS,
  UNIT_CONVERSIONS,
  formatCurrency as formatMarketCurrency,
  getDefaultStandard,
} from '@/lib/global-config';
import { getMaterialRate } from '@/lib/material-rates';
import { useWorld } from './WorldProvider';

export type GlobalConfigContextValue = {
  market: MarketCode;
  unitSystem: 'metric' | 'imperial';
  standard: StandardCode;
  currency: string;
  currencySymbol: string;
  region: string;
  setMarket: (market: MarketCode) => void;
  setUnitSystem: (unitSystem: 'metric' | 'imperial') => void;
  setStandard: (standard: StandardCode) => void;
  setRegion: (region: string) => void;
  formatCurrency: (value: number) => string;
  formatUnit: (value: number, metricUnit: string) => string;
  getRate: (material: string) => number | null;
  marketDef: (typeof MARKETS)[MarketCode];
  standardDef: (typeof STANDARDS)[StandardCode];
};

type PersistedConfig = {
  market: MarketCode;
  unitSystem: 'metric' | 'imperial';
  standard: StandardCode;
  region: string;
};

export const GlobalConfigContext = createContext<GlobalConfigContextValue | null>(null);

const LS_MARKET = 'buildcalcpro_market';
const LS_UNIT = 'buildcalcpro_unit';
const LS_STANDARD = 'buildcalcpro_standard';
const LS_REGION = 'buildcalcpro_region';
const CONFIG_EVENT = 'buildcalcpro:config-change';
let lastSnapshotKey = '';
let lastSnapshot: PersistedConfig | null = null;

function getMarketFromWorld(country?: string | null): MarketCode {
  const countryCode = country?.toUpperCase();
  return countryCode && countryCode in MARKETS ? (countryCode as MarketCode) : 'IN';
}

function getDefaultUnitSystem(market: MarketCode): 'metric' | 'imperial' {
  const unitSystem = MARKETS[market].unitSystem;
  return unitSystem === 'both' ? 'metric' : (unitSystem as 'metric' | 'imperial');
}

function getSnapshotKey(config: PersistedConfig) {
  return [config.market, config.unitSystem, config.standard, config.region].join('|');
}

function getCachedSnapshot(config: PersistedConfig): PersistedConfig {
  const snapshotKey = getSnapshotKey(config);

  if (lastSnapshot && lastSnapshotKey === snapshotKey) {
    return lastSnapshot;
  }

  lastSnapshotKey = snapshotKey;
  lastSnapshot = config;
  return config;
}

function getFallbackConfig(worldMarket: MarketCode): PersistedConfig {
  return getCachedSnapshot({
    market: worldMarket,
    unitSystem: getDefaultUnitSystem(worldMarket),
    standard: getDefaultStandard(worldMarket),
    region: MARKETS[worldMarket].regions[0]?.id || 'national',
  });
}

function readConfig(worldMarket: MarketCode): PersistedConfig {
  if (typeof window === 'undefined') {
    return getFallbackConfig(worldMarket);
  }

  const storedMarket = localStorage.getItem(LS_MARKET) as MarketCode | null;
  const storedUnitSystem = localStorage.getItem(LS_UNIT) as 'metric' | 'imperial' | null;
  const storedStandard = localStorage.getItem(LS_STANDARD) as StandardCode | null;
  const storedRegion = localStorage.getItem(LS_REGION);
  const urlMarket = new URLSearchParams(window.location.search).get('market')?.toUpperCase() as MarketCode | undefined;

  const market = storedMarket || urlMarket || worldMarket;
  const marketDef = MARKETS[market] || MARKETS.IN;

  return getCachedSnapshot({
    market,
    unitSystem: storedUnitSystem || getDefaultUnitSystem(market),
    standard: storedStandard || getDefaultStandard(market),
    region: storedRegion || marketDef.regions[0]?.id || 'national',
  });
}

function notifyConfigChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CONFIG_EVENT));
  }
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  const handler = () => onStoreChange();
  window.addEventListener('storage', handler);
  window.addEventListener('popstate', handler);
  window.addEventListener(CONFIG_EVENT, handler);

  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener('popstate', handler);
    window.removeEventListener(CONFIG_EVENT, handler);
  };
}

export function GlobalConfigProvider({ children }: { children: React.ReactNode }) {
  const worldContext = useWorld();
  const worldMarket = useMemo(() => getMarketFromWorld(worldContext?.country), [worldContext?.country]);

  const config = useSyncExternalStore(
    subscribe,
    () => readConfig(worldMarket),
    () => getFallbackConfig(worldMarket)
  );

  const setMarket = useCallback(
    (market: MarketCode) => {
      const marketDef = MARKETS[market];
      const unitSystem =
        marketDef.unitSystem === 'both' ? readConfig(worldMarket).unitSystem : (marketDef.unitSystem as 'metric' | 'imperial');
      const standard = getDefaultStandard(market);
      const region = marketDef.regions[0]?.id || 'national';

      if (typeof window !== 'undefined') {
        localStorage.setItem(LS_MARKET, market);
        localStorage.setItem(LS_UNIT, unitSystem);
        localStorage.setItem(LS_STANDARD, standard);
        localStorage.setItem(LS_REGION, region);
        const url = new URL(window.location.href);
        url.searchParams.set('market', market);
        window.history.replaceState({}, '', url.toString());
        notifyConfigChanged();
      }
    },
    [worldMarket]
  );

  const setUnitSystem = useCallback((unitSystem: 'metric' | 'imperial') => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LS_UNIT, unitSystem);
      notifyConfigChanged();
    }
  }, []);

  const setStandard = useCallback((standard: StandardCode) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LS_STANDARD, standard);
      notifyConfigChanged();
    }
  }, []);

  const setRegion = useCallback((region: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LS_REGION, region);
      notifyConfigChanged();
    }
  }, []);

  const formatCurrency = useCallback((value: number) => formatMarketCurrency(value, config.market), [config.market]);

  const formatUnit = useCallback(
    (value: number, metricUnit: string) => {
      if (config.unitSystem === 'metric') {
        return `${value.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${metricUnit}`;
      }

      const conversions: Record<string, { fn: (input: number) => number; unit: string }> = {
        m: { fn: UNIT_CONVERSIONS.m_to_ft, unit: 'ft' },
        mm: { fn: UNIT_CONVERSIONS.mm_to_in, unit: 'in' },
        'm²': { fn: UNIT_CONVERSIONS.m2_to_ft2, unit: 'ft²' },
        'm³': { fn: UNIT_CONVERSIONS.m3_to_yd3, unit: 'yd³' },
        kg: { fn: UNIT_CONVERSIONS.kg_to_lb, unit: 'lb' },
        tonnes: { fn: UNIT_CONVERSIONS.tonne_to_ton, unit: 'tons' },
        MPa: { fn: UNIT_CONVERSIONS.mpa_to_psi, unit: 'psi' },
        litres: { fn: UNIT_CONVERSIONS.liter_to_gal, unit: 'gal' },
      };

      const conversion = conversions[metricUnit];
      if (!conversion) {
        return `${value.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${metricUnit}`;
      }

      return `${conversion.fn(value).toLocaleString(undefined, { maximumFractionDigits: 2 })} ${conversion.unit}`;
    },
    [config.unitSystem]
  );

  const getRate = useCallback((material: string) => getMaterialRate(config.market, material, config.region), [config.market, config.region]);

  const value = useMemo<GlobalConfigContextValue>(
    () => ({
      market: config.market,
      unitSystem: config.unitSystem,
      standard: config.standard,
      currency: MARKETS[config.market].currency,
      currencySymbol: MARKETS[config.market].currencySymbol,
      region: config.region,
      setMarket,
      setUnitSystem,
      setStandard,
      setRegion,
      formatCurrency,
      formatUnit,
      getRate,
      marketDef: MARKETS[config.market],
      standardDef: STANDARDS[config.standard],
    }),
    [config, setMarket, setUnitSystem, setStandard, setRegion, formatCurrency, formatUnit, getRate]
  );

  return <GlobalConfigContext.Provider value={value}>{children}</GlobalConfigContext.Provider>;
}
