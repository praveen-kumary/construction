/* Asphalt / Tarmac Calculator — USA, UK, Australia */
import { buildCalc } from '../calc-factory';

export const ASPHALT_CALC = buildCalc({
  slug: 'asphalt-tarmac-calculator', cat: 'earthwork', name: 'Asphalt / Tarmac Calculator', emoji: '🛣️',
  desc: 'Calculate asphalt/tarmac tonnage for driveways, parking lots, and roads. Supports multiple depth options and application types.',
  formula: 'Volume = L × W × Depth. Weight = Volume × 2,323 kg/m³ (145 lb/ft³)',
  fn: (i) => {
    const L = i.length || 0;
    const W = i.width || 0;
    const depthMM = i.depth || 75;
    const depthM = depthMM / 1000;
    const area = L * W;
    const volume = area * depthM;
    const density = 2323; // kg/m³
    const weightKg = volume * density;
    const weightTonnes = weightKg / 1000;
    const truckLoads = Math.ceil(weightTonnes / 10);
    const pricePerTonne = i.price_per_tonne || 0;
    return {
      weight_tonnes: Math.round(weightTonnes * 100) / 100,
      area: Math.round(area * 100) / 100,
      volume: Math.round(volume * 1000) / 1000,
      truck_loads: truckLoads,
      estimated_cost: pricePerTonne > 0 ? Math.round(weightTonnes * pricePerTonne) : 0,
    };
  },
  std: { US: { code: 'ASTM D3515', version: '2022' }, GB: { code: 'BS 594987', version: '2015' } },
  ins: [
    { id: 'length', label: 'Length', um: 'm', ui: 'ft' },
    { id: 'width', label: 'Width', um: 'm', ui: 'ft' },
    { id: 'depth', label: 'Asphalt Depth', um: 'mm', ui: 'in' },
    { id: 'price_per_tonne', label: 'Price per Tonne (optional)', um: '$/t', ui: '$/t', req: false },
  ],
  outs: [
    { id: 'weight_tonnes', label: 'Asphalt Required', um: 'tonnes', ui: 'tons', pri: true },
    { id: 'area', label: 'Surface Area', um: 'm²', ui: 'sqft' },
    { id: 'volume', label: 'Volume', um: 'm³', ui: 'yd³' },
    { id: 'truck_loads', label: 'Truck Loads (10t)', um: 'loads', ui: 'loads' },
    { id: 'estimated_cost', label: 'Estimated Cost', um: '$', ui: '$' },
  ],
  conf: 88, tol: 12, stdRef: 'ASTM D3515 / BS 594987',
  related: ['concrete-volume-calculator', 'mulch-topsoil-calculator'], next: [],
  faq: [
    { q: 'How thick should a residential driveway be?', a: '2-3 inches (50-75mm) of asphalt over 6-8 inches (150-200mm) of compacted aggregate base.' },
    { q: 'How much does asphalt weigh per cubic yard?', a: 'Hot-mix asphalt weighs approximately 2 tons (1.8 tonnes) per cubic yard.' },
    { q: 'How many tons of asphalt per square foot?', a: 'At 2 inches thick: approximately 0.055 tons per square foot, or about 18 square feet per ton.' },
  ],
  tests: [{ inputs: { length: 10, width: 5, depth: 75 }, expected: { weight_tonnes: 8.71 } }],
});
