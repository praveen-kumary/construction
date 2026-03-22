/* Roofing Shingles Calculator — USA, Canada */
import { buildCalc } from '../calc-factory';

export const SHINGLES_CALC = buildCalc({
  slug: 'shingles-roofing-calculator', cat: 'roofing', name: 'Roofing Shingles Calculator', emoji: '🏠',
  desc: 'Calculate shingle bundles, underlayment, ridge cap, and nails for any roof. Supports gable, hip, shed, and complex roof types with pitch multipliers.',
  formula: 'True Area = Base Area × Pitch Multiplier. Squares = True Area / 9.29 m² (100 sqft). Bundles = Squares × 3.',
  fn: (i) => {
    const L = i.roof_length || 0;
    const W = i.roof_width || 0;
    const wastePct = (i.wastage || 15) / 100;

    const pitchMultipliers: Record<string, number> = {
      '3:12': 1.031, '4:12': 1.054, '5:12': 1.083,
      '6:12': 1.118, '7:12': 1.158, '8:12': 1.202,
      '9:12': 1.250, '10:12': 1.302, '12:12': 1.414,
    };
    const pitch = i.pitch || '4:12';
    const pMult = pitchMultipliers[pitch] || 1.054;

    const roofTypeMultiplier: Record<string, number> = {
      'gable': 2, 'hip': 2.1, 'shed': 1, 'complex': 2.3,
    };
    const sideMult = roofTypeMultiplier[i.roof_type || 'gable'] || 2;

    const baseArea = L * W * sideMult;
    const trueArea = baseArea * pMult;
    const trueAreaSqft = trueArea * 10.7639;
    const squares = trueAreaSqft / 100;
    const bundles = Math.ceil(squares * 3 * (1 + wastePct));

    const ridgeCapBundles = Math.ceil(L * 3.28084 / 35);   // ~35 lf per bundle
    const underlaymentRolls = Math.ceil(squares * 1.1);      // 1 roll per square
    const nailsLbs = Math.ceil(squares * 2.5);

    return {
      shingle_bundles: bundles,
      roof_squares: Math.round(squares * 100) / 100,
      true_area: Math.round(trueArea * 100) / 100,
      ridge_cap_bundles: ridgeCapBundles,
      underlayment_rolls: underlaymentRolls,
      nails_lbs: nailsLbs,
    };
  },
  std: { US: { code: 'ASTM D3462', version: '2021' }, CA: { code: 'CSA A123.5', version: '2020' } },
  ins: [
    { id: 'roof_length', label: 'Roof Length (ridge)', um: 'm', ui: 'ft' },
    { id: 'roof_width', label: 'Roof Width (eave to ridge, one side)', um: 'm', ui: 'ft' },
    { id: 'roof_type', label: 'Type: gable/hip/shed/complex', um: 'type', ui: 'type', req: false },
    { id: 'pitch', label: 'Pitch (e.g. 4:12)', um: 'ratio', ui: 'ratio', req: false },
    { id: 'wastage', label: 'Wastage % (10-20)', um: '%', ui: '%', req: false },
  ],
  outs: [
    { id: 'shingle_bundles', label: 'Shingle Bundles', um: 'bundles', ui: 'bundles', pri: true },
    { id: 'roof_squares', label: 'Roof Squares', um: 'sq', ui: 'sq' },
    { id: 'true_area', label: 'True Roof Area', um: 'm²', ui: 'sqft' },
    { id: 'ridge_cap_bundles', label: 'Ridge Cap Bundles', um: 'bundles', ui: 'bundles' },
    { id: 'underlayment_rolls', label: 'Underlayment Rolls', um: 'rolls', ui: 'rolls' },
    { id: 'nails_lbs', label: 'Roofing Nails', um: 'kg', ui: 'lbs' },
  ],
  conf: 85, tol: 15, stdRef: 'ASTM D3462 / CSA A123.5',
  related: ['roofing-material-calculator', 'lumber-board-feet-calculator'], next: [],
  faq: [
    { q: 'How many bundles per square?', a: '3 bundles of standard 3-tab or architectural shingles = 1 square (100 sq ft of coverage).' },
    { q: 'What pitch multiplier should I use?', a: '4:12 pitch = 1.054×, 6:12 = 1.118×, 12:12 (45°) = 1.414×. Higher pitch = more true area.' },
    { q: 'How many squares is a typical house?', a: 'A 2,000 sqft home typically has 15-25 squares of roofing, depending on roof complexity.' },
  ],
  tests: [{ inputs: { roof_length: 12, roof_width: 5, pitch: '4:12', roof_type: 'gable' }, expected: {} }],
});
