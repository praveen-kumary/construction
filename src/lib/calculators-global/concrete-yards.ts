/* Concrete Yards Calculator — #1 searched US construction query */
import { buildCalc } from '../calc-factory';

export const CONCRETE_YARDS_CALC = buildCalc({
  slug: 'concrete-yards-calculator', cat: 'concrete', name: 'Concrete Yards Calculator', emoji: '🏗️',
  desc: 'Calculate cubic yards of concrete for slabs, footings, columns, and walls. The #1 searched concrete calculator in the USA. Includes bag equivalents and truck loads.',
  formula: 'Volume (ft³) = L(ft) × W(ft) × D(in)/12. Cubic Yards = ft³ / 27.',
  fn: (i) => {
    const L = i.length || 0;         // ft
    const W = i.width || 0;          // ft
    const D_in = i.thickness || 4;   // inches
    const qty = i.quantity || 1;
    const wastePct = (i.wastage || 5) / 100;

    const vol_ft3 = L * W * (D_in / 12) * qty;
    const vol_yd3 = vol_ft3 / 27;
    const total_yd3 = vol_yd3 * (1 + wastePct);
    const vol_m3 = total_yd3 * 0.764555;

    const bags_60lb = Math.ceil(vol_ft3 / 0.45);   // 60lb bag yields 0.45 ft³
    const bags_80lb = Math.ceil(vol_ft3 / 0.60);    // 80lb bag yields 0.60 ft³
    const trucks = Math.ceil(total_yd3 / 10);        // 10 yd³ per truck

    const price_per_yd3 = i.price_per_yd3 || 155;
    const cost = Math.round(total_yd3 * price_per_yd3);

    return {
      total_cubic_yards: Math.round(total_yd3 * 100) / 100,
      cubic_feet: Math.round(vol_ft3 * 100) / 100,
      cubic_meters: Math.round(vol_m3 * 1000) / 1000,
      bags_60lb: bags_60lb,
      bags_80lb: bags_80lb,
      mixer_trucks: trucks,
      estimated_cost: cost,
    };
  },
  std: { US: { code: 'ACI 318', version: '2022' }, CA: { code: 'CSA A23.3', version: '2019' } },
  ins: [
    { id: 'length', label: 'Length', um: 'm', ui: 'ft' },
    { id: 'width', label: 'Width', um: 'm', ui: 'ft' },
    { id: 'thickness', label: 'Thickness / Depth', um: 'mm', ui: 'in' },
    { id: 'quantity', label: 'Number of Elements', um: 'nos', ui: 'nos', req: false },
    { id: 'wastage', label: 'Wastage %', um: '%', ui: '%', req: false },
    { id: 'price_per_yd3', label: 'Price per Yd³ (optional)', um: '$/yd³', ui: '$/yd³', req: false },
  ],
  outs: [
    { id: 'total_cubic_yards', label: 'Total Cubic Yards', um: 'yd³', ui: 'yd³', pri: true },
    { id: 'cubic_feet', label: 'Cubic Feet', um: 'ft³', ui: 'ft³' },
    { id: 'cubic_meters', label: 'Cubic Meters', um: 'm³', ui: 'm³' },
    { id: 'bags_60lb', label: '60-lb Bags Equivalent', um: 'bags', ui: 'bags' },
    { id: 'bags_80lb', label: '80-lb Bags Equivalent', um: 'bags', ui: 'bags' },
    { id: 'mixer_trucks', label: 'Ready-Mix Trucks (10 yd³)', um: 'trucks', ui: 'trucks' },
    { id: 'estimated_cost', label: 'Estimated Cost', um: '$', ui: '$' },
  ],
  conf: 92, tol: 8, stdRef: 'ACI 318 / CSA A23.3',
  related: ['concrete-volume-calculator', 'slab-concrete-calculator', 'footing-concrete-calculator'], next: ['cement-quantity-calculator'],
  faq: [
    { q: 'How many yards of concrete for a 20×20 slab?', a: 'A 20×20 ft slab at 4 inches deep needs ~5 cubic yards (4.94 yd³ before wastage, ~5.2 yd³ with 5% wastage).' },
    { q: 'How many 60-lb bags make a cubic yard?', a: 'Approximately 60 bags of 60-lb concrete mix per cubic yard. For 80-lb bags, about 45.' },
    { q: 'What is the standard slab thickness for a patio?', a: '4 inches (100mm) for patios and walkways, 6 inches (150mm) for driveways and areas with vehicle traffic.' },
  ],
  tests: [{ inputs: { length: 20, width: 20, thickness: 4, wastage: 5 }, expected: { total_cubic_yards: 5.19 } }],
});
