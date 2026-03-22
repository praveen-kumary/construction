import { buildCalc } from '../calc-factory';

export const CONCRETE_CALCS = [
  buildCalc({
    slug: 'cement-quantity-calculator', cat: 'concrete', name: 'Cement Quantity Calculator', emoji: '🧱',
    desc: 'Calculate exact cement quantity in bags for any concrete mix. Supports M10 to M40 grades with IS 456 and ACI mix design ratios.',
    formula: 'Cement = (Dry Volume × Cement Ratio / Sum of Ratios × 1440) / 50',
    fn: (i) => {
      const vol = (i.length||0)*(i.width||0)*(i.thickness||0);
      const dry = vol * 1.54;
      const ratio = i.mix_ratio || 5.5; // 1:1.5:3 = 5.5
      const cementVol = dry / (1 + ratio);
      const bags = Math.ceil((cementVol * 1440) / 50);
      return { cement_bags: bags, cement_kg: Math.round(bags * 50), cement_volume: Math.round(cementVol*1000)/1000 };
    },
    std: { IN: {code:'IS 456',version:'2000'}, US: {code:'ACI 211',version:'2022'} },
    ins: [
      {id:'length',label:'Length',um:'m',ui:'ft'},
      {id:'width',label:'Width',um:'m',ui:'ft'},
      {id:'thickness',label:'Thickness',um:'m',ui:'ft'},
      {id:'mix_ratio',label:'Mix Ratio Sum (e.g. 5.5 for 1:1.5:3)',um:'ratio',ui:'ratio',req:false}
    ],
    outs: [
      {id:'cement_bags',label:'Cement Bags (50kg)',um:'bags',ui:'bags',pri:true},
      {id:'cement_kg',label:'Total Cement Weight',um:'kg',ui:'lbs'},
      {id:'cement_volume',label:'Cement Volume',um:'m³',ui:'cft'}
    ],
    conf: 92, tol: 8, stdRef: 'IS 456 / ACI 211', related: ['concrete-volume-calculator','sand-quantity-calculator'], next: ['sand-quantity-calculator','aggregate-quantity-calculator'],
    faq: [
      {q:'How many bags of cement per cubic meter of concrete?',a:'For M20 grade (1:1.5:3), you need approximately 8 bags (400kg) of cement per cubic meter of concrete.'},
      {q:'What is the dry volume factor 1.54?',a:'When concrete is mixed, it loses about 54% volume due to air voids being filled. So dry volume = wet volume × 1.54.'},
      {q:'Which mix ratio should I use?',a:'M15: 1:2:4 (sum=7), M20: 1:1.5:3 (sum=5.5), M25: 1:1:2 (sum=4). Higher grade = more cement.'}
    ],
    tests: [{inputs:{length:10,width:10,thickness:0.15,mix_ratio:5.5},expected:{cement_bags:61}}]
  }),

  buildCalc({
    slug: 'concrete-mix-ratio-calculator', cat: 'concrete', name: 'Concrete Mix Ratio Calculator', emoji: '🧱',
    desc: 'Get exact cement, sand, and aggregate quantities for any concrete grade from M5 to M50. Supports nominal and design mix as per IS 10262.',
    formula: 'For 1:x:y ratio → Cement = DryVol/(1+x+y), Sand = Cement×x, Aggregate = Cement×y',
    fn: (i) => {
      const vol = i.volume || 1;
      const dry = vol * 1.54;
      const c = i.cement_part || 1, s = i.sand_part || 1.5, a = i.agg_part || 3;
      const sum = c + s + a;
      const cVol = dry * c / sum;
      const sVol = dry * s / sum;
      const aVol = dry * a / sum;
      return { cement_bags: Math.ceil((cVol*1440)/50), sand_volume: Math.round(sVol*100)/100, aggregate_volume: Math.round(aVol*100)/100, water_litres: Math.round(cVol*1440*0.5) };
    },
    std: { IN: {code:'IS 10262',version:'2019'}, US: {code:'ACI 211.1',version:'2022'} },
    ins: [
      {id:'volume',label:'Wet Concrete Volume',um:'m³',ui:'cft'},
      {id:'cement_part',label:'Cement Part (e.g. 1)',um:'part',ui:'part',req:false},
      {id:'sand_part',label:'Sand Part (e.g. 1.5)',um:'part',ui:'part',req:false},
      {id:'agg_part',label:'Aggregate Part (e.g. 3)',um:'part',ui:'part',req:false}
    ],
    outs: [
      {id:'cement_bags',label:'Cement Required',um:'bags',ui:'bags',pri:true},
      {id:'sand_volume',label:'Sand Volume',um:'m³',ui:'cft'},
      {id:'aggregate_volume',label:'Aggregate Volume',um:'m³',ui:'cft'},
      {id:'water_litres',label:'Water Required',um:'litres',ui:'gal'}
    ],
    conf: 90, tol: 10, stdRef: 'IS 10262 / ACI 211.1', related: ['cement-quantity-calculator','concrete-volume-calculator'], next: ['sand-quantity-calculator'],
    faq: [
      {q:'What is the standard mix ratio for M20 concrete?',a:'M20 uses 1:1.5:3 (cement:sand:aggregate) with a water-cement ratio of 0.5.'},
      {q:'What is the difference between nominal and design mix?',a:'Nominal mix uses fixed ratios (M5-M20). Design mix is lab-tested for specific strength requirements (M25+).'},
      {q:'How much water per bag of cement?',a:'Generally 25 litres per 50kg bag for a W/C ratio of 0.5.'}
    ],
    tests: [{inputs:{volume:1,cement_part:1,sand_part:1.5,agg_part:3},expected:{cement_bags:8}}]
  }),

  buildCalc({
    slug: 'ready-mix-concrete-cost-calculator', cat: 'concrete', name: 'Ready Mix Concrete Cost Calculator', emoji: '🧱',
    desc: 'Estimate ready-mix concrete delivery cost including pump charges, GST, and transport. Supports M20 to M40 grades with regional pricing.',
    formula: 'Total Cost = Volume × Rate per m³ + Pump Charges + Transport',
    fn: (i, c) => {
      const vol = i.volume || 1;
      const rate = i.rate_per_m3 || (c.country === 'IN' ? 5500 : c.country === 'US' ? 150 : 120);
      const pump = i.pump_charge || (c.country === 'IN' ? 1500 : 200);
      const transport = i.transport || 0;
      const base = vol * rate;
      const gst = base * 0.18;
      return { base_cost: Math.round(base), gst_amount: Math.round(gst), pump_charge: pump, total_cost: Math.round(base + gst + pump + transport) };
    },
    std: { IN: {code:'IS 4926',version:'2003'} },
    ins: [
      {id:'volume',label:'Concrete Volume',um:'m³',ui:'cyd'},
      {id:'rate_per_m3',label:'Rate per m³ (leave blank for auto)',um:'₹/m³',ui:'$/cyd',req:false},
      {id:'pump_charge',label:'Pump Charges',um:'₹',ui:'$',req:false},
      {id:'transport',label:'Transport Cost',um:'₹',ui:'$',req:false}
    ],
    outs: [
      {id:'total_cost',label:'Total Cost (incl. GST)',um:'₹',ui:'$',pri:true},
      {id:'base_cost',label:'Base Material Cost',um:'₹',ui:'$'},
      {id:'gst_amount',label:'GST (18%)',um:'₹',ui:'$'},
      {id:'pump_charge',label:'Pump Charges',um:'₹',ui:'$'}
    ],
    conf: 85, tol: 15, stdRef: 'IS 4926 / Market Rates', related: ['concrete-volume-calculator','concrete-mix-ratio-calculator'], next: [],
    faq: [
      {q:'What is the current rate of ready-mix concrete in India?',a:'M20 grade costs ₹4,500–5,500/m³, M25 costs ₹5,000–6,500/m³ depending on city and supplier (2026).'},
      {q:'Are pump charges separate?',a:'Yes, boom pump charges are typically ₹1,500–3,000 per trip, separate from concrete cost.'},
      {q:'Is GST applicable?',a:'Yes, 18% GST is applicable on ready-mix concrete in India.'}
    ],
    tests: [{inputs:{volume:10,rate_per_m3:5500},expected:{base_cost:55000}}]
  }),

  buildCalc({
    slug: 'slab-concrete-calculator', cat: 'concrete', name: 'Slab Concrete Calculator', emoji: '🧱',
    desc: 'Calculate concrete volume, steel reinforcement, and cost for RCC slabs. Includes standard slab thickness recommendations per IS 456.',
    formula: 'Volume = L×W×D, Steel = Volume × steel% × 7850 kg/m³',
    fn: (i) => {
      const vol = (i.length||0)*(i.width||0)*(i.depth||0.15);
      const steelPct = (i.steel_pct || 1) / 100;
      return { volume: Math.round(vol*100)/100, steel_kg: Math.round(vol*steelPct*7850), shuttering_area: Math.round((i.length||0)*(i.width||0)*100)/100 };
    },
    std: { IN: {code:'IS 456',version:'2000'}, US: {code:'ACI 318',version:'2022'} },
    ins: [
      {id:'length',label:'Slab Length',um:'m',ui:'ft'},
      {id:'width',label:'Slab Width',um:'m',ui:'ft'},
      {id:'depth',label:'Slab Depth/Thickness',um:'m',ui:'ft'},
      {id:'steel_pct',label:'Steel Percentage (default 1%)',um:'%',ui:'%',req:false}
    ],
    outs: [
      {id:'volume',label:'Concrete Volume',um:'m³',ui:'cft',pri:true},
      {id:'steel_kg',label:'Steel Reinforcement',um:'kg',ui:'lbs'},
      {id:'shuttering_area',label:'Shuttering Area',um:'m²',ui:'sqft'}
    ],
    conf: 93, tol: 7, stdRef: 'IS 456 Cl. 26.5.2', related: ['concrete-volume-calculator','rebar-weight-calculator'], next: ['rebar-weight-calculator'],
    faq: [
      {q:'What is the standard slab thickness for residential?',a:'For residential buildings: 100-125mm for rooms up to 3m span, 150mm for 4-5m span.'},
      {q:'How much steel is used in a slab?',a:'Typically 0.7-1.0% of concrete volume for one-way slabs, 1.0-1.5% for two-way slabs.'},
      {q:'What is shuttering area?',a:'Shuttering area equals the slab area (L×W) for flat slabs. Side shuttering is additional.'}
    ],
    tests: [{inputs:{length:5,width:4,depth:0.15,steel_pct:1},expected:{volume:3}}]
  }),

  buildCalc({
    slug: 'footing-concrete-calculator', cat: 'concrete', name: 'Footing Concrete Calculator', emoji: '🧱',
    desc: 'Calculate concrete volume for isolated, strip, and raft footings. Includes excavation volume and PCC bed requirement.',
    formula: 'Isolated: L×W×D per footing × count. Strip: L×W×D continuous.',
    fn: (i) => {
      const l = i.length||0, w = i.width||0, d = i.depth||0, n = i.count||1;
      const vol = l * w * d * n;
      const pcc = l * w * 0.075 * n; // 75mm PCC bed
      const excavation = l * (w+0.3) * (d+0.15) * n; // extra 150mm each side + PCC
      return { concrete_volume: Math.round(vol*100)/100, pcc_volume: Math.round(pcc*1000)/1000, excavation_volume: Math.round(excavation*100)/100 };
    },
    std: { IN: {code:'IS 456',version:'2000'}, US: {code:'ACI 318',version:'2022'} },
    ins: [
      {id:'length',label:'Footing Length',um:'m',ui:'ft'},
      {id:'width',label:'Footing Width',um:'m',ui:'ft'},
      {id:'depth',label:'Footing Depth',um:'m',ui:'ft'},
      {id:'count',label:'Number of Footings',um:'nos',ui:'nos',req:false}
    ],
    outs: [
      {id:'concrete_volume',label:'Concrete Volume',um:'m³',ui:'cft',pri:true},
      {id:'pcc_volume',label:'PCC Bed Volume (75mm)',um:'m³',ui:'cft'},
      {id:'excavation_volume',label:'Excavation Volume',um:'m³',ui:'cft'}
    ],
    conf: 92, tol: 8, stdRef: 'IS 456 / ACI 318', related: ['concrete-volume-calculator','column-concrete-calculator'], next: ['column-concrete-calculator'],
    faq: [
      {q:'What is the minimum footing depth?',a:'As per IS 456, minimum depth is 300mm for isolated footings. Practically 450-600mm for single storey.'},
      {q:'Why is PCC bed needed under footings?',a:'PCC (Plain Cement Concrete) of 75-100mm thickness provides a level surface and prevents direct contact with soil.'},
      {q:'How to calculate for strip footing?',a:'Enter the total length of the strip, width of footing, and depth. Set count to 1.'}
    ],
    tests: [{inputs:{length:1.5,width:1.5,depth:0.45,count:4},expected:{concrete_volume:4.05}}]
  }),

  buildCalc({
    slug: 'column-concrete-calculator', cat: 'concrete', name: 'Column Concrete Calculator', emoji: '🧱',
    desc: 'Calculate concrete volume and steel for rectangular and circular RCC columns. Per IS 456 minimum dimensions and reinforcement requirements.',
    formula: 'Rectangular: L×W×H. Circular: π×r²×H. Steel: 0.8-6% of cross-section.',
    fn: (i) => {
      const h = i.height||3;
      let vol: number, perim: number;
      if (i.diameter && i.diameter > 0) {
        const r = i.diameter/2000; // mm to m
        vol = Math.PI * r * r * h;
        perim = Math.PI * (i.diameter/1000);
      } else {
        const l = (i.length||0.3), w = (i.width||0.3);
        vol = l * w * h;
        perim = 2*(l+w);
      }
      const n = i.count||1;
      const steelPct = (i.steel_pct || 2) / 100;
      return { concrete_volume: Math.round(vol*n*1000)/1000, steel_kg: Math.round(vol*steelPct*7850*n), shuttering_area: Math.round(perim*h*n*100)/100 };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'length',label:'Column Length (rect)',um:'m',ui:'ft',req:false},
      {id:'width',label:'Column Width (rect)',um:'m',ui:'ft',req:false},
      {id:'diameter',label:'Column Diameter (circular)',um:'mm',ui:'in',req:false},
      {id:'height',label:'Column Height',um:'m',ui:'ft'},
      {id:'count',label:'Number of Columns',um:'nos',ui:'nos',req:false},
      {id:'steel_pct',label:'Steel % (default 2%)',um:'%',ui:'%',req:false}
    ],
    outs: [
      {id:'concrete_volume',label:'Total Concrete',um:'m³',ui:'cft',pri:true},
      {id:'steel_kg',label:'Steel Required',um:'kg',ui:'lbs'},
      {id:'shuttering_area',label:'Shuttering Area',um:'m²',ui:'sqft'}
    ],
    conf: 91, tol: 9, stdRef: 'IS 456 Cl. 26.5.3', related: ['beam-concrete-calculator','footing-concrete-calculator'], next: ['beam-concrete-calculator'],
    faq: [
      {q:'What is the minimum column size?',a:'As per IS 456, minimum 200mm for short columns. Practically 230×230mm (9"×9") for residential.'},
      {q:'How much steel is needed in a column?',a:'Minimum 0.8% and maximum 6% of cross-sectional area as per IS 456 Clause 26.5.3.'},
      {q:'Rectangular vs circular column?',a:'Circular columns are stronger for same cross-section area but harder to construct. Rectangular is common in buildings.'}
    ],
    tests: [{inputs:{length:0.3,width:0.3,height:3,count:4,steel_pct:2},expected:{concrete_volume:1.08}}]
  }),

  buildCalc({
    slug: 'beam-concrete-calculator', cat: 'concrete', name: 'Beam Concrete Calculator', emoji: '🧱',
    desc: 'Calculate concrete volume, steel reinforcement, and shuttering for RCC beams. Covers simply supported and cantilever beams per IS 456.',
    formula: 'Volume = Width × Depth × Length. Steel = 1-2% of volume.',
    fn: (i) => {
      const w = i.width || 0.23, d = i.depth || 0.45, l = i.length || 0, n = i.count || 1;
      const vol = w * d * l * n;
      const steelPct = (i.steel_pct || 1.5)/100;
      const shuttering = (2*d + w) * l * n; // sides + bottom
      return { concrete_volume: Math.round(vol*1000)/1000, steel_kg: Math.round(vol*steelPct*7850), shuttering_area: Math.round(shuttering*100)/100 };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'width',label:'Beam Width',um:'m',ui:'ft'},
      {id:'depth',label:'Beam Depth (overall)',um:'m',ui:'ft'},
      {id:'length',label:'Beam Span/Length',um:'m',ui:'ft'},
      {id:'count',label:'Number of Beams',um:'nos',ui:'nos',req:false},
      {id:'steel_pct',label:'Steel % (default 1.5%)',um:'%',ui:'%',req:false}
    ],
    outs: [
      {id:'concrete_volume',label:'Concrete Volume',um:'m³',ui:'cft',pri:true},
      {id:'steel_kg',label:'Steel Required',um:'kg',ui:'lbs'},
      {id:'shuttering_area',label:'Shuttering Area',um:'m²',ui:'sqft'}
    ],
    conf: 91, tol: 9, stdRef: 'IS 456', related: ['column-concrete-calculator','slab-concrete-calculator'], next: ['rebar-weight-calculator'],
    faq: [
      {q:'What is the standard beam size for residential?',a:'230mm × 450mm (9"×18") for spans up to 4m. 230mm × 600mm for spans up to 6m.'},
      {q:'What is the depth to span ratio for beams?',a:'IS 456 recommends L/20 for simply supported and L/7 for cantilever beams.'},
      {q:'How is shuttering area calculated?',a:'Shuttering = (2 × depth + width) × span. Both sides and bottom of the beam.'}
    ],
    tests: [{inputs:{width:0.23,depth:0.45,length:5,count:4},expected:{concrete_volume:2.07}}]
  }),

  buildCalc({
    slug: 'staircase-concrete-calculator', cat: 'concrete', name: 'Staircase Concrete Calculator', emoji: '🧱',
    desc: 'Calculate concrete volume for dog-leg, open-well, and straight-flight staircases. Accounts for waist slab, steps, and landing.',
    formula: 'Volume = (Waist slab area × thickness + Step volume) × flight count',
    fn: (i) => {
      const steps = i.num_steps || 10;
      const riser = (i.riser || 150) / 1000; // mm to m
      const tread = (i.tread || 300) / 1000;
      const width = i.width || 1;
      const waist = (i.waist || 125) / 1000;
      const flightLen = Math.sqrt(Math.pow(steps*riser,2) + Math.pow(steps*tread,2));
      const waistVol = flightLen * width * waist;
      const stepVol = 0.5 * riser * tread * width * steps;
      const landingVol = (i.landing_length || 1) * width * waist;
      const total = waistVol + stepVol + landingVol;
      return { concrete_volume: Math.round(total*1000)/1000, steps_volume: Math.round(stepVol*1000)/1000, waist_volume: Math.round(waistVol*1000)/1000 };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'num_steps',label:'Number of Steps',um:'nos',ui:'nos'},
      {id:'riser',label:'Riser Height',um:'mm',ui:'in'},
      {id:'tread',label:'Tread Width',um:'mm',ui:'in'},
      {id:'width',label:'Stair Width',um:'m',ui:'ft'},
      {id:'waist',label:'Waist Slab Thickness',um:'mm',ui:'in'},
      {id:'landing_length',label:'Landing Length',um:'m',ui:'ft',req:false}
    ],
    outs: [
      {id:'concrete_volume',label:'Total Concrete Volume',um:'m³',ui:'cft',pri:true},
      {id:'steps_volume',label:'Steps Volume',um:'m³',ui:'cft'},
      {id:'waist_volume',label:'Waist Slab Volume',um:'m³',ui:'cft'}
    ],
    conf: 88, tol: 12, stdRef: 'IS 456 / NBC India', related: ['concrete-volume-calculator','rebar-weight-calculator'], next: ['rebar-weight-calculator'],
    faq: [
      {q:'What is the standard riser and tread for residential?',a:'150mm riser and 300mm tread (6" and 12") as per National Building Code of India.'},
      {q:'What is waist slab?',a:'The inclined slab supporting the steps. Minimum thickness 125mm for spans up to 3m.'},
      {q:'How to calculate for a dog-leg staircase?',a:'Calculate each flight separately and add the mid-landing. Typically 2 flights per floor.'}
    ],
    tests: [{inputs:{num_steps:10,riser:150,tread:300,width:1,waist:125},expected:{}}]
  }),

  buildCalc({
    slug: 'concrete-weight-calculator', cat: 'concrete', name: 'Concrete Weight Calculator', emoji: '🧱',
    desc: 'Calculate the weight of concrete elements. RCC density: 2500 kg/m³, PCC: 2400 kg/m³, lightweight: 1850 kg/m³.',
    formula: 'Weight = Volume × Density',
    fn: (i) => {
      const vol = i.volume || ((i.length||0)*(i.width||0)*(i.thickness||0));
      const density = i.density || 2500;
      const wt = vol * density;
      return { weight_kg: Math.round(wt), weight_tonnes: Math.round(wt/1000*100)/100, weight_kn: Math.round(wt*9.81/1000*100)/100 };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'volume',label:'Concrete Volume (or use L×W×T below)',um:'m³',ui:'cft',req:false},
      {id:'length',label:'Length',um:'m',ui:'ft',req:false},
      {id:'width',label:'Width',um:'m',ui:'ft',req:false},
      {id:'thickness',label:'Thickness',um:'m',ui:'ft',req:false},
      {id:'density',label:'Density (default 2500)',um:'kg/m³',ui:'lb/cft',req:false}
    ],
    outs: [
      {id:'weight_kg',label:'Weight',um:'kg',ui:'lbs',pri:true},
      {id:'weight_tonnes',label:'Weight',um:'tonnes',ui:'tons'},
      {id:'weight_kn',label:'Weight (Force)',um:'kN',ui:'kip'}
    ],
    conf: 95, tol: 5, stdRef: 'IS 456 / IS 875', related: ['concrete-volume-calculator'], next: [],
    faq: [
      {q:'What is the density of RCC?',a:'2500 kg/m³ (RCC), 2400 kg/m³ (PCC), 1850 kg/m³ (lightweight aggregate concrete).'},
      {q:'Why calculate concrete weight?',a:'For structural design, crane capacity planning, transport load calculation, and dead load analysis.'},
      {q:'What is kN value used for?',a:'kN (kilo-Newtons) is used in structural analysis as a force unit: Weight in kN = kg × 9.81 / 1000.'}
    ],
    tests: [{inputs:{volume:1,density:2500},expected:{weight_kg:2500}}]
  }),

  buildCalc({
    slug: 'dry-volume-calculator', cat: 'concrete', name: 'Dry Volume Calculator', emoji: '🧱',
    desc: 'Convert wet concrete volume to dry volume considering 54% bulking factor. Essential for material quantity estimation.',
    formula: 'Dry Volume = Wet Volume × 1.54',
    fn: (i) => {
      const wet = i.wet_volume || ((i.length||0)*(i.width||0)*(i.thickness||0));
      const dry = wet * 1.54;
      return { dry_volume: Math.round(dry*1000)/1000, wet_volume: Math.round(wet*1000)/1000, bulking_factor: 1.54 };
    },
    std: {},
    ins: [
      {id:'wet_volume',label:'Wet Volume (or use L×W×T)',um:'m³',ui:'cft',req:false},
      {id:'length',label:'Length',um:'m',ui:'ft',req:false},
      {id:'width',label:'Width',um:'m',ui:'ft',req:false},
      {id:'thickness',label:'Thickness',um:'m',ui:'ft',req:false}
    ],
    outs: [
      {id:'dry_volume',label:'Dry Volume',um:'m³',ui:'cft',pri:true},
      {id:'wet_volume',label:'Wet Volume',um:'m³',ui:'cft'},
      {id:'bulking_factor',label:'Bulking Factor',um:'×',ui:'×'}
    ],
    conf: 97, tol: 3, stdRef: 'Standard Practice', related: ['wet-volume-calculator','cement-quantity-calculator'], next: ['cement-quantity-calculator'],
    faq: [
      {q:'Why is dry volume more than wet volume?',a:'When aggregates and sand are compacted with cement paste, air voids (about 54%) are filled, reducing volume.'},
      {q:'Is 1.54 always correct?',a:'1.54 is standard for nominal mixes. For design mixes, it can range from 1.52 to 1.57 depending on aggregate grading.'}
    ],
    tests: [{inputs:{wet_volume:1},expected:{dry_volume:1.54}}]
  }),

  buildCalc({
    slug: 'wet-volume-calculator', cat: 'concrete', name: 'Wet Volume Calculator', emoji: '🧱',
    desc: 'Calculate the wet (compacted) volume of concrete required for any structural element. Input dimensions to get actual placement volume.',
    formula: 'Wet Volume = Length × Width × Depth',
    fn: (i) => {
      const vol = (i.length||0)*(i.width||0)*(i.depth||0);
      const extraPct = (i.wastage||5)/100;
      return { wet_volume: Math.round(vol*1000)/1000, with_wastage: Math.round(vol*(1+extraPct)*1000)/1000, dry_equivalent: Math.round(vol*1.54*1000)/1000 };
    },
    std: {},
    ins: [
      {id:'length',label:'Length',um:'m',ui:'ft'},
      {id:'width',label:'Width',um:'m',ui:'ft'},
      {id:'depth',label:'Depth/Thickness',um:'m',ui:'ft'},
      {id:'wastage',label:'Wastage % (default 5%)',um:'%',ui:'%',req:false}
    ],
    outs: [
      {id:'wet_volume',label:'Wet Volume',um:'m³',ui:'cft',pri:true},
      {id:'with_wastage',label:'Volume incl. Wastage',um:'m³',ui:'cft'},
      {id:'dry_equivalent',label:'Dry Volume Equivalent',um:'m³',ui:'cft'}
    ],
    conf: 97, tol: 3, stdRef: 'Standard Practice', related: ['dry-volume-calculator','concrete-volume-calculator'], next: ['dry-volume-calculator'],
    faq: [{q:'What wastage to add?',a:'5% for machine mixed, 10% for hand mixed, 2-3% for ready-mix delivery.'}],
    tests: [{inputs:{length:5,width:4,depth:0.15},expected:{wet_volume:3}}]
  }),

  buildCalc({
    slug: 'cement-bags-calculator', cat: 'concrete', name: 'Cement Bags Calculator', emoji: '🧱',
    desc: 'Directly calculate number of 50kg cement bags needed for any concrete work. Just enter volume and grade.',
    formula: 'Bags = (Volume × 1.54 / (1+ratio)) × 1440 / 50',
    fn: (i) => {
      const vol = i.volume || 1;
      const grades: Record<string,number> = {'M10':7,'M15':7,'M20':5.5,'M25':4,'M30':3.5};
      const ratio = grades[i.grade||'M20'] || 5.5;
      const dry = vol * 1.54;
      const bags = Math.ceil((dry/(1+ratio)) * 1440 / 50);
      return { bags: bags, total_weight: bags*50, cost_estimate: bags * (i.bag_price||400) };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'volume',label:'Concrete Volume',um:'m³',ui:'cft'},
      {id:'grade',label:'Grade (M10/M15/M20/M25/M30)',um:'grade',ui:'grade',req:false},
      {id:'bag_price',label:'Price per Bag',um:'₹',ui:'$',req:false}
    ],
    outs: [
      {id:'bags',label:'Cement Bags (50kg)',um:'bags',ui:'bags',pri:true},
      {id:'total_weight',label:'Total Cement',um:'kg',ui:'lbs'},
      {id:'cost_estimate',label:'Cement Cost',um:'₹',ui:'$'}
    ],
    conf: 93, tol: 7, stdRef: 'IS 456', related: ['cement-quantity-calculator','sand-quantity-calculator'], next: ['sand-quantity-calculator'],
    faq: [
      {q:'How many bags for 1 cubic meter M20?',a:'Approximately 8 bags (400kg) of cement for 1m³ of M20 grade concrete.'},
      {q:'What is the weight of one cement bag?',a:'Standard bag weight in India is 50kg. In the US, it is typically 94 lbs (42.6kg).'}
    ],
    tests: [{inputs:{volume:1,grade:'M20'},expected:{bags:8}}]
  }),

  buildCalc({
    slug: 'sand-quantity-calculator', cat: 'concrete', name: 'Sand Quantity Calculator', emoji: '🧱',
    desc: 'Calculate sand (fine aggregate) quantity for concrete and mortar work. Includes volume in m³ and weight in tonnes.',
    formula: 'Sand Volume = Dry Volume × Sand Ratio / Sum of Ratios',
    fn: (i) => {
      const vol = i.volume || 1;
      const dry = vol * 1.54;
      const ratioSum = i.ratio_sum || 5.5;
      const sandPart = i.sand_part || 1.5;
      const sandVol = dry * sandPart / (1+ratioSum);
      return { sand_volume: Math.round(sandVol*1000)/1000, sand_weight: Math.round(sandVol*1600), cft_volume: Math.round(sandVol*35.315*100)/100 };
    },
    std: {},
    ins: [
      {id:'volume',label:'Concrete Volume (wet)',um:'m³',ui:'cft'},
      {id:'sand_part',label:'Sand Part in Ratio (default 1.5)',um:'part',ui:'part',req:false},
      {id:'ratio_sum',label:'Ratio Sum (e.g. 5.5 for 1:1.5:3)',um:'sum',ui:'sum',req:false}
    ],
    outs: [
      {id:'sand_volume',label:'Sand Volume',um:'m³',ui:'cft',pri:true},
      {id:'sand_weight',label:'Sand Weight (at 1600 kg/m³)',um:'kg',ui:'lbs'},
      {id:'cft_volume',label:'Sand Volume',um:'cft',ui:'cft'}
    ],
    conf: 90, tol: 10, stdRef: 'IS 383 / ASTM C33', related: ['aggregate-quantity-calculator','cement-quantity-calculator'], next: ['aggregate-quantity-calculator'],
    faq: [
      {q:'What is the density of sand?',a:'River sand: 1450-1600 kg/m³, M-sand: 1550-1700 kg/m³, Crushed sand: 1600-1750 kg/m³.'},
      {q:'How much sand for 1m³ of M20 concrete?',a:'Approximately 0.42 m³ (672 kg) of sand for 1m³ of M20 (1:1.5:3) concrete.'}
    ],
    tests: [{inputs:{volume:1,sand_part:1.5,ratio_sum:5.5},expected:{}}]
  }),

  buildCalc({
    slug: 'aggregate-quantity-calculator', cat: 'concrete', name: 'Aggregate Quantity Calculator', emoji: '🧱',
    desc: 'Calculate coarse aggregate (gravel/stone chips) volume and weight for concrete. Supports 10mm, 20mm, and 40mm aggregate sizes.',
    formula: 'Aggregate Volume = Dry Volume × Aggregate Ratio / Sum of Ratios',
    fn: (i) => {
      const vol = i.volume || 1;
      const dry = vol * 1.54;
      const ratioSum = i.ratio_sum || 5.5;
      const aggPart = i.agg_part || 3;
      const aggVol = dry * aggPart / (1+ratioSum);
      return { aggregate_volume: Math.round(aggVol*1000)/1000, aggregate_weight: Math.round(aggVol*1500), cft_volume: Math.round(aggVol*35.315*100)/100 };
    },
    std: { IN: {code:'IS 383',version:'2016'} },
    ins: [
      {id:'volume',label:'Concrete Volume (wet)',um:'m³',ui:'cft'},
      {id:'agg_part',label:'Aggregate Part in Ratio (default 3)',um:'part',ui:'part',req:false},
      {id:'ratio_sum',label:'Ratio Sum (e.g. 5.5 for 1:1.5:3)',um:'sum',ui:'sum',req:false}
    ],
    outs: [
      {id:'aggregate_volume',label:'Aggregate Volume',um:'m³',ui:'cft',pri:true},
      {id:'aggregate_weight',label:'Aggregate Weight',um:'kg',ui:'lbs'},
      {id:'cft_volume',label:'Aggregate Volume',um:'cft',ui:'cft'}
    ],
    conf: 90, tol: 10, stdRef: 'IS 383 / ASTM C33', related: ['sand-quantity-calculator','cement-quantity-calculator'], next: [],
    faq: [
      {q:'What size aggregate for building construction?',a:'20mm for most structural work, 10mm for thin sections, 40mm for mass concrete and foundations.'},
      {q:'Aggregate density?',a:'Coarse aggregate: 1400-1600 kg/m³ (loose), 1500-1700 kg/m³ (compacted).'}
    ],
    tests: [{inputs:{volume:1,agg_part:3,ratio_sum:5.5},expected:{}}]
  }),

  buildCalc({
    slug: 'pcc-calculator', cat: 'concrete', name: 'PCC Calculator', emoji: '🧱',
    desc: 'Calculate Plain Cement Concrete (PCC) quantity for foundation bedding, flooring, and levelling. M10 and M15 grades with material breakdown.',
    formula: 'Volume = L×W×T. Materials based on M10 (1:3:6) or M15 (1:2:4) ratio.',
    fn: (i) => {
      const vol = (i.length||0)*(i.width||0)*(i.thickness||0.075);
      const dry = vol * 1.54;
      const ratio = i.grade === 'M10' ? 10 : 7; // 1:3:6=10, 1:2:4=7
      const cement = (dry/(1+ratio))*1440;
      return { volume: Math.round(vol*1000)/1000, cement_bags: Math.ceil(cement/50), sand_volume: Math.round(dry*(i.grade==='M10'?3:2)/(1+ratio)*1000)/1000, aggregate_volume: Math.round(dry*(i.grade==='M10'?6:4)/(1+ratio)*1000)/1000 };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'length',label:'Length',um:'m',ui:'ft'},
      {id:'width',label:'Width',um:'m',ui:'ft'},
      {id:'thickness',label:'Thickness (default 75mm)',um:'m',ui:'ft'},
      {id:'grade',label:'Grade: M10 or M15',um:'grade',ui:'grade',req:false}
    ],
    outs: [
      {id:'volume',label:'PCC Volume',um:'m³',ui:'cft',pri:true},
      {id:'cement_bags',label:'Cement Bags',um:'bags',ui:'bags'},
      {id:'sand_volume',label:'Sand Required',um:'m³',ui:'cft'},
      {id:'aggregate_volume',label:'Aggregate Required',um:'m³',ui:'cft'}
    ],
    conf: 93, tol: 7, stdRef: 'IS 456', related: ['rcc-calculator','concrete-volume-calculator'], next: ['footing-concrete-calculator'],
    faq: [
      {q:'What thickness for PCC under footings?',a:'75mm minimum as per IS 456. 100mm is common practice.'},
      {q:'PCC vs RCC?',a:'PCC has no steel reinforcement and is used for levelling/bedding. RCC has steel and is used for structural elements.'}
    ],
    tests: [{inputs:{length:10,width:10,thickness:0.075},expected:{volume:7.5}}]
  }),

  buildCalc({
    slug: 'rcc-calculator', cat: 'concrete', name: 'RCC Calculator', emoji: '🧱',
    desc: 'Complete RCC (Reinforced Cement Concrete) material calculator. Get concrete volume, steel weight, cement bags, sand, and aggregate quantities.',
    formula: 'Volume = L×W×D. Cement/Sand/Agg from mix ratio. Steel from % of volume.',
    fn: (i) => {
      const vol = (i.length||0)*(i.width||0)*(i.depth||0);
      const dry = vol*1.54;
      const ratioSum = 5.5; // M20 default
      const bags = Math.ceil((dry/(1+ratioSum))*1440/50);
      const steelPct = (i.steel_pct||1.5)/100;
      return { volume: Math.round(vol*1000)/1000, cement_bags: bags, sand_m3: Math.round(dry*1.5/(1+ratioSum)*1000)/1000, aggregate_m3: Math.round(dry*3/(1+ratioSum)*1000)/1000, steel_kg: Math.round(vol*steelPct*7850) };
    },
    std: { IN: {code:'IS 456',version:'2000'}, US: {code:'ACI 318',version:'2022'} },
    ins: [
      {id:'length',label:'Length',um:'m',ui:'ft'},
      {id:'width',label:'Width',um:'m',ui:'ft'},
      {id:'depth',label:'Depth/Thickness',um:'m',ui:'ft'},
      {id:'steel_pct',label:'Steel % (default 1.5%)',um:'%',ui:'%',req:false}
    ],
    outs: [
      {id:'volume',label:'Concrete Volume',um:'m³',ui:'cft',pri:true},
      {id:'cement_bags',label:'Cement Bags',um:'bags',ui:'bags'},
      {id:'sand_m3',label:'Sand',um:'m³',ui:'cft'},
      {id:'aggregate_m3',label:'Aggregate',um:'m³',ui:'cft'},
      {id:'steel_kg',label:'Steel Required',um:'kg',ui:'lbs'}
    ],
    conf: 90, tol: 10, stdRef: 'IS 456 / ACI 318', related: ['pcc-calculator','concrete-volume-calculator'], next: [],
    faq: [
      {q:'What is RCC?',a:'Reinforced Cement Concrete — concrete strengthened with steel bars to resist tension forces.'},
      {q:'Steel percentage for different elements?',a:'Slabs: 0.7-1%, Beams: 1-2%, Columns: 0.8-6%, Footings: 0.5-0.8%.'}
    ],
    tests: [{inputs:{length:5,width:4,depth:0.15,steel_pct:1},expected:{volume:3}}]
  }),

  buildCalc({
    slug: 'concrete-strength-estimator', cat: 'concrete', name: 'Concrete Strength Estimator', emoji: '🧱',
    desc: 'Estimate compressive strength of concrete based on water-cement ratio using Abrams law. Predict 7-day and 28-day strength.',
    formula: "Abrams' Law: fc = A / B^(w/c), where A=96.55, B=8.2 for OPC",
    fn: (i) => {
      const wc = i.wc_ratio || 0.5;
      const strength28 = 96.55 / Math.pow(8.2, wc); // Abrams' Law approximation
      const strength7 = strength28 * 0.65;
      const gradeMap = (s: number) => s >= 40 ? 'M40+' : s >= 30 ? 'M30' : s >= 25 ? 'M25' : s >= 20 ? 'M20' : s >= 15 ? 'M15' : 'M10';
      return { strength_28day: Math.round(strength28*10)/10, strength_7day: Math.round(strength7*10)/10, approx_grade: gradeMap(strength28) };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'wc_ratio',label:'Water-Cement Ratio',um:'ratio',ui:'ratio'}
    ],
    outs: [
      {id:'strength_28day',label:'28-Day Strength',um:'MPa',ui:'psi',pri:true},
      {id:'strength_7day',label:'7-Day Strength',um:'MPa',ui:'psi'},
      {id:'approx_grade',label:'Approximate Grade',um:'',ui:''}
    ],
    conf: 80, tol: 20, stdRef: "Abrams' Law / IS 456", related: ['water-cement-ratio-calculator','concrete-curing-time-estimator'], next: [],
    faq: [
      {q:'What is a good W/C ratio?',a:'0.40-0.45 for high strength (M30+), 0.50 for M20, 0.55-0.60 for M15.'},
      {q:"What is Abrams' Law?",a:'States that concrete strength is inversely proportional to the water-cement ratio. Lower W/C = higher strength.'}
    ],
    tests: [{inputs:{wc_ratio:0.5},expected:{}}]
  }),

  buildCalc({
    slug: 'water-cement-ratio-calculator', cat: 'concrete', name: 'Water-Cement Ratio Calculator', emoji: '🧱',
    desc: 'Calculate the water-cement ratio and water quantity for concrete mixing. Based on target slump, exposure, and grade requirements.',
    formula: 'W/C = Water (litres) / Cement (kg). Water per bag = W/C × 50',
    fn: (i) => {
      const cement_kg = (i.cement_bags || 1) * 50;
      const wc = i.wc_ratio || 0.5;
      const water = cement_kg * wc;
      return { water_litres: Math.round(water), water_per_bag: Math.round(wc*50*10)/10, total_cement_kg: cement_kg };
    },
    std: { IN: {code:'IS 456',version:'2000'}, US: {code:'ACI 211',version:'2022'} },
    ins: [
      {id:'cement_bags',label:'Number of Cement Bags (50kg)',um:'bags',ui:'bags'},
      {id:'wc_ratio',label:'W/C Ratio (default 0.5)',um:'ratio',ui:'ratio',req:false}
    ],
    outs: [
      {id:'water_litres',label:'Total Water Required',um:'litres',ui:'gal',pri:true},
      {id:'water_per_bag',label:'Water per Bag',um:'litres/bag',ui:'gal/bag'},
      {id:'total_cement_kg',label:'Total Cement',um:'kg',ui:'lbs'}
    ],
    conf: 95, tol: 5, stdRef: 'IS 456 Table 5 / ACI 211', related: ['concrete-strength-estimator','cement-bags-calculator'], next: [],
    faq: [
      {q:'How much water per 50kg cement bag?',a:'25 litres for W/C=0.50, 22.5 for W/C=0.45, 20 for W/C=0.40.'},
      {q:'Max W/C ratio per IS 456?',a:'Mild exposure: 0.55, Moderate: 0.50, Severe: 0.45, Very severe: 0.45, Extreme: 0.40.'}
    ],
    tests: [{inputs:{cement_bags:8,wc_ratio:0.5},expected:{water_litres:200}}]
  }),

  buildCalc({
    slug: 'concrete-curing-time-estimator', cat: 'concrete', name: 'Concrete Curing Time Estimator', emoji: '🧱',
    desc: 'Estimate concrete curing time and strength gain at different ages. Shows strength development curve from 1 to 28 days.',
    formula: 'Strength at day n = 28-day strength × n / (4.0 + 0.85n) (ACI empirical)',
    fn: (i) => {
      const f28 = i.target_strength || 25; // MPa
      const day = i.days || 28;
      const strengthAtDay = f28 * day / (4.0 + 0.85 * day);
      const pct = (strengthAtDay / f28) * 100;
      const minCuring = i.exposure === 'severe' ? 10 : 7;
      return { strength_at_day: Math.round(strengthAtDay*10)/10, percentage: Math.round(pct), min_curing_days: minCuring };
    },
    std: { IN: {code:'IS 456',version:'2000'} },
    ins: [
      {id:'target_strength',label:'28-Day Target Strength',um:'MPa',ui:'psi'},
      {id:'days',label:'Age of Concrete (days)',um:'days',ui:'days'},
      {id:'exposure',label:'Exposure: mild/severe',um:'',ui:'',req:false}
    ],
    outs: [
      {id:'strength_at_day',label:'Strength at Given Age',um:'MPa',ui:'psi',pri:true},
      {id:'percentage',label:'% of 28-Day Strength',um:'%',ui:'%'},
      {id:'min_curing_days',label:'Minimum Curing Period',um:'days',ui:'days'}
    ],
    conf: 80, tol: 20, stdRef: 'IS 456 / ACI 308', related: ['concrete-strength-estimator','water-cement-ratio-calculator'], next: [],
    faq: [
      {q:'What is the minimum curing period?',a:'7 days for OPC, 10 days for blended cements, 14 days for mass concrete.'},
      {q:'Strength at 7 days vs 28 days?',a:'7-day strength is approximately 65% of 28-day strength for OPC concrete.'},
      {q:'What happens if curing is stopped early?',a:'Concrete can lose up to 40% of its potential strength if not cured properly.'}
    ],
    tests: [{inputs:{target_strength:25,days:7},expected:{}}]
  }),
];
