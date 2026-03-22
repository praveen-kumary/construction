/* ═══════════════════════════════════════════════════════════════
   FILE: lib/standard-adapters.ts
   TYPE: NEW — Safe to add, touches nothing existing
   PURPOSE: Pre/post processing for imperial conversions + market-aware outputs
   ═══════════════════════════════════════════════════════════════ */

import { UNIT_CONVERSIONS, STANDARDS, formatCementBags, type MarketCode, type StandardCode } from './global-config';
import { CalcInputs, CalcOutputs } from './calculators';

// ─────────────────────────────────────────────────────────────
// INPUT CONVERSION: Imperial → Metric before formula runs
// ─────────────────────────────────────────────────────────────

/**
 * Convert a set of imperial inputs to metric.
 * Uses the input field's unit declarations to determine conversion.
 */
export function convertInputsToMetric(
  inputs: CalcInputs,
  inputDefs: { id: string; unit_metric?: string; unit_imperial?: string }[]
) {
  const result = { ...inputs };

  for (const def of inputDefs) {
    const val = result[def.id];
    if (val === undefined || val === null || val === '' || typeof val !== 'number') continue;

    const imp = def.unit_imperial;
    switch (imp) {
      case 'ft':   result[def.id] = UNIT_CONVERSIONS.ft_to_m(val); break;
      case 'in':   result[def.id] = UNIT_CONVERSIONS.in_to_mm(val); break;
      case 'sqft': case 'ft²': result[def.id] = UNIT_CONVERSIONS.ft2_to_m2(val); break;
      case 'cft':  case 'ft³': result[def.id] = UNIT_CONVERSIONS.ft3_to_m3(val); break;
      case 'cyd':  case 'yd³': result[def.id] = UNIT_CONVERSIONS.yd3_to_m3(val); break;
      case 'lbs':  case 'lb':  result[def.id] = UNIT_CONVERSIONS.lb_to_kg(val); break;
      case 'psi':  result[def.id] = UNIT_CONVERSIONS.psi_to_mpa(val); break;
      case 'gal':  result[def.id] = UNIT_CONVERSIONS.gal_to_liter(val); break;
      // No conversion needed for dimensionless units (%, ratio, nos, bags, etc.)
      default: break;
    }
  }

  return result;
}

// ─────────────────────────────────────────────────────────────
// OUTPUT CONVERSION: Metric → Imperial for display
// ─────────────────────────────────────────────────────────────

export function convertOutputsToImperial(
  outputs: CalcOutputs,
  outputDefs: { id: string; unit_metric?: string; unit_imperial?: string }[]
) {
  const result = { ...outputs };

  for (const def of outputDefs) {
    const val = result[def.id];
    if (val === undefined || val === null || typeof val !== 'number') continue;

    const met = def.unit_metric;
    switch (met) {
      case 'm':     result[def.id] = UNIT_CONVERSIONS.m_to_ft(val); break;
      case 'mm':    result[def.id] = UNIT_CONVERSIONS.mm_to_in(val); break;
      case 'm²':    result[def.id] = UNIT_CONVERSIONS.m2_to_ft2(val); break;
      case 'm³':    result[def.id] = UNIT_CONVERSIONS.m3_to_yd3(val); break;
      case 'kg':    result[def.id] = UNIT_CONVERSIONS.kg_to_lb(val); break;
      case 'tonnes': result[def.id] = UNIT_CONVERSIONS.tonne_to_ton(val); break;
      case 'MPa':   result[def.id] = UNIT_CONVERSIONS.mpa_to_psi(val); break;
      case 'litres': result[def.id] = UNIT_CONVERSIONS.liter_to_gal(val); break;
      case 'kN':    result[def.id] = val * 0.2248; break; // kN → kip
      case 'cft':   result[def.id] = val; break; // already in cft
      default: break;
    }
  }

  return result;
}

// ─────────────────────────────────────────────────────────────
// CEMENT BAG ADAPTER: Convert kg output to market-specific bags
// ─────────────────────────────────────────────────────────────

export function adaptCementOutput(totalKg: number, market: MarketCode) {
  return formatCementBags(totalKg, market);
}

// ─────────────────────────────────────────────────────────────
// CONCRETE GRADE ADAPTER: Get grades for current standard
// ─────────────────────────────────────────────────────────────

export function getConcreteGrades(standard: StandardCode) {
  return STANDARDS[standard].concreteGrades;
}

export function getSteelGrades(standard: StandardCode) {
  return STANDARDS[standard].steelGrades;
}

/**
 * Map a grade label from one standard to the closest match in another.
 * Uses fck (MPa) as the universal comparison key.
 */
export function mapGradeAcrossStandards(
  fromLabel: string,
  fromStandard: StandardCode,
  toStandard: StandardCode
): string {
  const fromGrades = STANDARDS[fromStandard].concreteGrades;
  const toGrades = STANDARDS[toStandard].concreteGrades;

  const source = fromGrades.find(g => g.label === fromLabel);
  if (!source) return toGrades[0]?.label || fromLabel;

  // Find closest fck match
  let closest = toGrades[0];
  let minDiff = Math.abs(closest.fck - source.fck);

  for (const g of toGrades) {
    const diff = Math.abs(g.fck - source.fck);
    if (diff < minDiff) {
      minDiff = diff;
      closest = g;
    }
  }

  return closest.label;
}

// ─────────────────────────────────────────────────────────────
// BRICK DIMENSIONS: Per standard
// ─────────────────────────────────────────────────────────────

export const BRICK_DIMENSIONS: Record<string, { l: number; w: number; h: number; joint: number; per_m3: number; label: string }> = {
  IS: { l: 230, w: 115, h: 75, joint: 10, per_m3: 500, label: 'IS 1077 (230×115×75mm)' },
  ACI: { l: 203, w: 92, h: 57, joint: 9.5, per_m3: 576, label: 'ASTM C62 Modular (203×92×57mm)' },
  Eurocode: { l: 215, w: 102.5, h: 65, joint: 10, per_m3: 530, label: 'BS EN 771 (215×102.5×65mm)' },
  AS: { l: 230, w: 110, h: 76, joint: 10, per_m3: 500, label: 'AS 3700 (230×110×76mm)' },
  CSA: { l: 203, w: 92, h: 57, joint: 10, per_m3: 560, label: 'CSA A82 Modular' },
};

// ─────────────────────────────────────────────────────────────
// CONSTRUCTION COST RANGES: Per market + quality
// ─────────────────────────────────────────────────────────────

export const CONSTRUCTION_COST_RANGES: Record<MarketCode, { unit: string; basic: [number, number]; standard: [number, number]; premium: [number, number] }> = {
  IN: { unit: '₹/sqft', basic: [1400, 1600], standard: [1800, 2200], premium: [2800, 3500] },
  US: { unit: '$/sqft', basic: [120, 150], standard: [160, 220], premium: [280, 400] },
  GB: { unit: '£/m²', basic: [1200, 1500], standard: [1800, 2200], premium: [2800, 4000] },
  AE: { unit: 'AED/sqft', basic: [180, 250], standard: [250, 400], premium: [400, 700] },
  AU: { unit: 'A$/m²', basic: [1800, 2200], standard: [2400, 3000], premium: [3500, 5000] },
  CA: { unit: 'C$/sqft', basic: [150, 180], standard: [200, 280], premium: [320, 450] },
  DE: { unit: '€/m²', basic: [1500, 1800], standard: [1800, 2400], premium: [2800, 4000] },
  ROW: { unit: '$/sqft', basic: [80, 120], standard: [120, 180], premium: [200, 350] },
};
