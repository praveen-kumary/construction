/* Drywall / Gypsum Board Calculator — USA, UK, Australia, Canada */
import { buildCalc } from '../calc-factory';

export const DRYWALL_CALC = buildCalc({
  slug: 'drywall-gypsum-calculator', cat: 'structural', name: 'Drywall / Gypsum Board Calculator', emoji: '🪧',
  desc: 'Calculate drywall sheets, joint compound, tape, and screws for any room. Supports 4×8, 4×10, and 4×12 ft sheet sizes. Per ASTM C1396.',
  formula: 'Wall Area = 2(L+W)×H − Doors − Windows. Sheets = Area × (1+Wastage%) / Sheet Area',
  fn: (i) => {
    const L = i.room_length || 0;
    const W = i.room_width || 0;
    const H = i.wall_height || 2.4;
    const doors = i.doors || 0;
    const windows = i.windows || 0;
    const doCeiling = i.ceiling ? 1 : 0;
    const wastePct = (i.wastage || 10) / 100;

    const doorArea = doors * 0.9 * 2.1;   // ~3ft × 7ft per door in metric
    const windowArea = windows * 0.9 * 1.2; // ~3ft × 4ft per window in metric
    const wallArea = 2 * (L + W) * H - doorArea - windowArea;
    const ceilingArea = doCeiling ? L * W : 0;
    const totalArea = wallArea + ceilingArea;

    const boardMap: Record<string, number> = { '4x8': 2.98, '4x9': 3.34, '4x10': 3.72, '4x12': 4.46 };
    const boardSize = i.board_size || '4x8';
    const bArea = boardMap[boardSize] || 2.98; // m²

    const sheets = Math.ceil(totalArea * (1 + wastePct) / bArea);
    const compound_buckets = Math.ceil(totalArea / 46.5);   // 1 × 5gal bucket per ~500sqft ≈ 46.5m²
    const tape_rolls = Math.ceil(totalArea / 18.6);          // 1 roll per ~200sqft
    const screw_boxes = Math.ceil(totalArea / 74.3);         // 1 lb box per ~800sqft

    return {
      boards_count: sheets,
      total_area: Math.round(totalArea * 100) / 100,
      joint_compound: compound_buckets,
      tape_rolls: tape_rolls,
      screw_boxes: screw_boxes,
    };
  },
  std: { US: { code: 'ASTM C1396', version: '2021' }, GB: { code: 'BS EN 520', version: '2004' } },
  ins: [
    { id: 'room_length', label: 'Room Length', um: 'm', ui: 'ft' },
    { id: 'room_width', label: 'Room Width', um: 'm', ui: 'ft' },
    { id: 'wall_height', label: 'Wall Height', um: 'm', ui: 'ft' },
    { id: 'doors', label: 'Number of Doors', um: 'nos', ui: 'nos', req: false },
    { id: 'windows', label: 'Number of Windows', um: 'nos', ui: 'nos', req: false },
    { id: 'ceiling', label: 'Include Ceiling? (1=yes)', um: 'bool', ui: 'bool', req: false },
    { id: 'board_size', label: 'Board Size (4x8, 4x10, 4x12)', um: 'size', ui: 'size', req: false },
    { id: 'wastage', label: 'Wastage %', um: '%', ui: '%', req: false },
  ],
  outs: [
    { id: 'boards_count', label: 'Drywall Sheets', um: 'sheets', ui: 'sheets', pri: true },
    { id: 'total_area', label: 'Total Wall+Ceiling Area', um: 'm²', ui: 'sqft' },
    { id: 'joint_compound', label: 'Joint Compound (5-gal buckets)', um: 'buckets', ui: 'buckets' },
    { id: 'tape_rolls', label: 'Drywall Tape Rolls', um: 'rolls', ui: 'rolls' },
    { id: 'screw_boxes', label: 'Screw Boxes (1 lb)', um: 'boxes', ui: 'boxes' },
  ],
  conf: 88, tol: 12, stdRef: 'ASTM C1396 / BS EN 520',
  related: ['painting-area-calculator', 'insulation-rvalue-calculator'], next: ['painting-area-calculator'],
  faq: [
    { q: 'How many sheets of drywall for a 12×12 room?', a: 'A 12×12 ft room with 8 ft ceilings needs approximately 12 sheets of 4×8 drywall (walls only), or 16 sheets including ceiling.' },
    { q: 'How much joint compound do I need?', a: 'Roughly one 5-gallon bucket per 500 sq ft of drywall for three coats (tape, fill, finish).' },
    { q: 'What thickness drywall should I use?', a: '1/2 inch (12.5mm) for walls with 16″ OC studs, 5/8 inch (15.9mm) for ceilings and fire-rated assemblies.' },
  ],
  tests: [{ inputs: { room_length: 3.66, room_width: 3.66, wall_height: 2.44, doors: 1, windows: 1 }, expected: { boards_count: 12 } }],
});
