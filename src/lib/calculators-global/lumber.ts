/* Lumber Calculator — USA, Canada, Australia */
import { buildCalc } from '../calc-factory';

export const LUMBER_CALC = buildCalc({
  slug: 'lumber-board-feet-calculator', cat: 'structural', name: 'Lumber / Board Feet Calculator', emoji: '🪵',
  desc: 'Calculate board feet, linear feet, weight, and cost for lumber. Supports all standard nominal sizes (2×4 through 6×6). Per AWC NDS 2018.',
  formula: 'Board Feet = (Thickness″ × Width″ × Length ft) / 12. Total = BF × Qty.',
  fn: (i) => {
    const NOMINAL: Record<string, { t: number; w: number; wt_per_lf: number }> = {
      '2x4': { t: 1.5, w: 3.5, wt_per_lf: 1.28 },
      '2x6': { t: 1.5, w: 5.5, wt_per_lf: 1.92 },
      '2x8': { t: 1.5, w: 7.25, wt_per_lf: 2.55 },
      '2x10': { t: 1.5, w: 9.25, wt_per_lf: 3.37 },
      '2x12': { t: 1.5, w: 11.25, wt_per_lf: 4.10 },
      '4x4': { t: 3.5, w: 3.5, wt_per_lf: 3.29 },
      '6x6': { t: 5.5, w: 5.5, wt_per_lf: 7.35 },
      '1x4': { t: 0.75, w: 3.5, wt_per_lf: 0.64 },
      '1x6': { t: 0.75, w: 5.5, wt_per_lf: 0.96 },
    };
    const size = NOMINAL[i.nominal_size || '2x4'] || NOMINAL['2x4'];
    const qty = i.quantity || 1;
    const lengthFt = i.length || 8;
    const bf_each = (size.t * size.w * lengthFt) / 12;
    const total_bf = bf_each * qty;
    const linear_ft = lengthFt * qty;
    const weight_lb = size.wt_per_lf * lengthFt * qty;
    const cubic_ft = (size.t / 12) * (size.w / 12) * lengthFt * qty;
    const price_per_bf = i.price_per_bf || 0.90;
    return {
      total_board_feet: Math.round(total_bf * 100) / 100,
      linear_feet: Math.round(linear_ft),
      cubic_feet: Math.round(cubic_ft * 100) / 100,
      weight: Math.round(weight_lb),
      estimated_cost: Math.round(total_bf * price_per_bf),
    };
  },
  std: { US: { code: 'AWC NDS', version: '2018' }, CA: { code: 'CSA O86', version: '2019' } },
  ins: [
    { id: 'quantity', label: 'Number of Pieces', um: 'nos', ui: 'nos' },
    { id: 'nominal_size', label: 'Nominal Size (2x4, 2x6, etc.)', um: 'size', ui: 'size' },
    { id: 'length', label: 'Length per Piece', um: 'm', ui: 'ft' },
    { id: 'price_per_bf', label: 'Price per Board Foot', um: '$/bf', ui: '$/bf', req: false },
  ],
  outs: [
    { id: 'total_board_feet', label: 'Total Board Feet', um: 'bf', ui: 'bf', pri: true },
    { id: 'linear_feet', label: 'Total Linear Feet', um: 'lf', ui: 'lf' },
    { id: 'cubic_feet', label: 'Cubic Feet', um: 'ft³', ui: 'ft³' },
    { id: 'weight', label: 'Estimated Weight', um: 'kg', ui: 'lb' },
    { id: 'estimated_cost', label: 'Estimated Cost', um: '$', ui: '$' },
  ],
  conf: 90, tol: 10, stdRef: 'AWC NDS 2018 / CSA O86',
  related: ['deck-area-calculator', 'shingles-roofing-calculator'], next: ['deck-area-calculator'],
  faq: [
    { q: 'What is a board foot?', a: 'A board foot is a volume unit: 1 ft × 1 ft × 1 inch thick = 144 cubic inches. Used in North America for lumber pricing.' },
    { q: 'What is the difference between nominal and actual size?', a: 'A "2×4" is actually 1.5″ × 3.5″ after planing. Nominal size is the rough-sawn dimension; actual is the dressed dimension.' },
    { q: 'How much does a 2×4×8 weigh?', a: 'Approximately 10.2 lbs for kiln-dried SPF (Spruce-Pine-Fir), the most common framing lumber.' },
  ],
  tests: [{ inputs: { quantity: 10, nominal_size: '2x4', length: 8 }, expected: { total_board_feet: 35 } }],
});
