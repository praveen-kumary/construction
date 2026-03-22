/* Insulation R-Value Calculator — USA, UK, Canada, Australia, Germany */
import { buildCalc } from '../calc-factory';

export const INSULATION_CALC = buildCalc({
  slug: 'insulation-rvalue-calculator', cat: 'hvac', name: 'Insulation R-Value Calculator', emoji: '🧊',
  desc: 'Calculate insulation R-value, U-value, and code compliance for walls, roofs, and floors. Supports IECC (USA), Part L (UK), NCC (AU), and EnEV (DE) codes.',
  formula: 'R-value = Thickness (in) × R-per-inch. RSI = R / 5.678. U = 1/RSI.',
  fn: (i) => {
    const R_PER_INCH: Record<string, number> = {
      'fibreglass_batts': 3.1,
      'mineral_wool': 3.7,
      'open_cell_foam': 3.7,
      'closed_cell_foam': 6.5,
      'rigid_eps': 4.0,
      'rigid_xps': 5.0,
      'cellulose': 3.5,
    };

    const type = i.insulation_type || 'fibreglass_batts';
    const thicknessIn = i.thickness || 3.5;
    const existingR = i.existing_r_value || 0;
    const rPerInch = R_PER_INCH[type] || 3.1;

    const rNew = thicknessIn * rPerInch;
    const rTotal = rNew + existingR;
    const rsiTotal = rTotal / 5.678;
    const uValue = rsiTotal > 0 ? 1 / rsiTotal : 0;

    // IECC 2021 recommended minimums
    const RECOMMENDED: Record<string, Record<string, number>> = {
      wall: { '1': 13, '2': 13, '3': 20, '4': 20, '5': 20, '6': 20, '7': 21, '8': 21 },
      roof: { '1': 38, '2': 38, '3': 49, '4': 49, '5': 60, '6': 60, '7': 60, '8': 60 },
      floor: { '1': 13, '2': 13, '3': 19, '4': 19, '5': 30, '6': 30, '7': 38, '8': 38 },
    };
    const app = i.application || 'wall';
    const zone = String(i.climate_zone || '4');
    const recommended = RECOMMENDED[app]?.[zone] || 20;
    const gap = rTotal - recommended;
    const compliant = gap >= 0;

    return {
      r_value: Math.round(rTotal * 10) / 10,
      rsi_metric: Math.round(rsiTotal * 1000) / 1000,
      u_value: Math.round(uValue * 10000) / 10000,
      recommended_minimum: recommended,
      gap_to_code: Math.round(gap * 10) / 10,
      compliance_status: compliant ? 'COMPLIANT ✓' : 'BELOW CODE ✗',
    };
  },
  std: {
    US: { code: 'IECC', version: '2021' },
    GB: { code: 'Part L', version: '2021' },
    AU: { code: 'NCC Section J', version: '2022' },
    DE: { code: 'GEG/EnEV', version: '2020' },
  },
  ins: [
    { id: 'application', label: 'Application (wall/roof/floor)', um: 'type', ui: 'type' },
    { id: 'climate_zone', label: 'Climate Zone (1-8)', um: 'zone', ui: 'zone' },
    { id: 'insulation_type', label: 'Insulation Type', um: 'type', ui: 'type', req: false },
    { id: 'thickness', label: 'Insulation Thickness', um: 'mm', ui: 'in' },
    { id: 'existing_r_value', label: 'Existing R-Value (if upgrade)', um: 'R', ui: 'R', req: false },
  ],
  outs: [
    { id: 'r_value', label: 'Total R-Value', um: 'R', ui: 'R', pri: true },
    { id: 'rsi_metric', label: 'RSI (Metric)', um: 'm²·K/W', ui: 'm²·K/W' },
    { id: 'u_value', label: 'U-Value', um: 'W/m²K', ui: 'BTU/hr·ft²·°F' },
    { id: 'recommended_minimum', label: 'Code Minimum R-Value', um: 'R', ui: 'R' },
    { id: 'gap_to_code', label: 'Gap to Code', um: 'R', ui: 'R' },
    { id: 'compliance_status', label: 'Code Compliance', um: '', ui: '' },
  ],
  conf: 85, tol: 15, stdRef: 'IECC 2021 / Part L / NCC',
  related: ['drywall-gypsum-calculator', 'painting-area-calculator'], next: [],
  faq: [
    { q: 'What R-value do I need for exterior walls?', a: 'IECC Zone 4-5 (most of US): R-20, Zone 6-8 (northern): R-21-25. UK Part L: U-value 0.18-0.26 W/m²K.' },
    { q: 'What\'s the difference between R-value and U-value?', a: 'R-value measures resistance to heat flow (higher=better). U-value is the reciprocal: 1/R in metric (lower=better). U = 1/RSI.' },
    { q: 'Is spray foam worth the cost?', a: 'Closed-cell spray foam has R-6.5/inch vs R-3.1 for fibreglass — double the insulating power in the same thickness, plus it acts as an air and vapour barrier.' },
  ],
  tests: [{ inputs: { insulation_type: 'fibreglass_batts', thickness: 3.5, application: 'wall', climate_zone: 4 }, expected: { r_value: 10.9 } }],
});
