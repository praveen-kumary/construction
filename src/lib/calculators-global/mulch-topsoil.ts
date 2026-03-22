/* Mulch / Topsoil / Gravel Calculator — USA, UK, Australia */
import { buildCalc } from '../calc-factory';

export const MULCH_CALC = buildCalc({
  slug: 'mulch-topsoil-calculator', cat: 'earthwork', name: 'Mulch / Topsoil / Gravel Calculator', emoji: '🌱',
  desc: 'Calculate cubic yards, bags, and bulk tons of mulch, topsoil, gravel, sand, bark chips, or crushed stone for landscaping. 200k+ monthly searches.',
  formula: 'Volume (ft³) = L × W × Depth/12. Yards = ft³/27. Tons = Yards × Density Factor.',
  fn: (i) => {
    const L = i.length || 0;
    const W = i.width || 0;
    const depthMM = i.depth || 75;      // mm
    const depthM = depthMM / 1000;
    const area = L * W;
    const volume_m3 = area * depthM;

    const DENSITY: Record<string, number> = {  // tonnes per m³
      'mulch': 0.52,
      'topsoil': 1.44,
      'gravel': 1.76,
      'sand': 1.70,
      'bark_chips': 0.32,
      'crushed_stone': 1.76,
    };
    const material = i.material || 'mulch';
    const density = DENSITY[material] || 0.52;

    const weightTonnes = volume_m3 * density;
    const volume_yd3 = volume_m3 * 1.30795;
    const volume_ft3 = volume_m3 * 35.3147;
    const bags_2cuft = Math.ceil(volume_ft3 / 2);
    const bags_3cuft = Math.ceil(volume_ft3 / 3);
    const truckLoads = Math.ceil(weightTonnes / 10);

    const pricePerYd3 = i.price_per_yd3 || 0;

    return {
      volume_cubic_yards: Math.round(volume_yd3 * 100) / 100,
      cubic_feet: Math.round(volume_ft3 * 100) / 100,
      cubic_meters: Math.round(volume_m3 * 1000) / 1000,
      bags_2cuft: bags_2cuft,
      bags_3cuft: bags_3cuft,
      bulk_tons: Math.round(weightTonnes * 100) / 100,
      truck_loads: truckLoads,
      estimated_cost: pricePerYd3 > 0 ? Math.round(volume_yd3 * pricePerYd3) : 0,
    };
  },
  std: {},
  ins: [
    { id: 'length', label: 'Area Length', um: 'm', ui: 'ft' },
    { id: 'width', label: 'Area Width', um: 'm', ui: 'ft' },
    { id: 'depth', label: 'Material Depth', um: 'mm', ui: 'in' },
    { id: 'material', label: 'Material Type', um: 'type', ui: 'type', req: false },
    { id: 'price_per_yd3', label: 'Price per Yd³ (optional)', um: '$/yd³', ui: '$/yd³', req: false },
  ],
  outs: [
    { id: 'volume_cubic_yards', label: 'Cubic Yards', um: 'yd³', ui: 'yd³', pri: true },
    { id: 'cubic_feet', label: 'Cubic Feet', um: 'ft³', ui: 'ft³' },
    { id: 'cubic_meters', label: 'Cubic Meters', um: 'm³', ui: 'm³' },
    { id: 'bags_2cuft', label: '2 cu.ft Bags', um: 'bags', ui: 'bags' },
    { id: 'bags_3cuft', label: '3 cu.ft Bags', um: 'bags', ui: 'bags' },
    { id: 'bulk_tons', label: 'Bulk Weight', um: 'tonnes', ui: 'tons' },
    { id: 'truck_loads', label: 'Truck Loads (10t)', um: 'loads', ui: 'loads' },
    { id: 'estimated_cost', label: 'Estimated Cost', um: '$', ui: '$' },
  ],
  conf: 88, tol: 12, stdRef: 'Industry Standard',
  related: ['asphalt-tarmac-calculator', 'concrete-yards-calculator'], next: [],
  faq: [
    { q: 'How many cubic yards of mulch do I need?', a: 'For a 10×10 ft area at 3 inches deep: 0.93 cubic yards. At 2 inches deep: 0.62 yd³. Multiply by $25-45/yd³ for cost.' },
    { q: 'How many bags of mulch in a cubic yard?', a: 'About 13.5 bags of 2 cu.ft mulch, or 9 bags of 3 cu.ft mulch equal one cubic yard.' },
    { q: 'What depth of gravel do I need for a driveway?', a: '4-6 inches (100-150mm) is standard. Use 3 layers: 4″ of large crushed stone base + 2″ of medium + 1″ fine top.' },
  ],
  tests: [{ inputs: { length: 3.05, width: 3.05, depth: 75, material: 'mulch' }, expected: {} }],
});
