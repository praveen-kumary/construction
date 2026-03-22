/* ═══════════════════════════════════════════════════════════════
   FILE: lib/seo-global.ts
   TYPE: NEW — Safe to add, touches nothing existing
   PURPOSE: Market-aware SEO metadata, hreflang tags, market-specific FAQ
   ═══════════════════════════════════════════════════════════════ */

import { MARKETS, STANDARDS, type MarketCode } from './global-config';

const BASE_URL = 'https://buildcalcpro.com';

// ─────────────────────────────────────────────────────────────
// Market-specific page title
// ─────────────────────────────────────────────────────────────

export function getMarketTitle(calcName: string, market: MarketCode): string {
  const m = MARKETS[market];
  const std = STANDARDS[m.defaultStandard];

  const unitLabel = m.unitSystem === 'imperial' ? 'Cubic Yards' : 'm³';

  const titles: Record<MarketCode, string> = {
    US: `${calcName} | ${unitLabel} | Free | BuildCalcPRO`,
    GB: `${calcName} | m³ | ${std.concreteDesign} | BuildCalcPRO`,
    IN: `${calcName} | ${std.concreteDesign} | Free | BuildCalcPRO`,
    AE: `${calcName} | UAE | Eurocode | BuildCalcPRO`,
    AU: `${calcName} | ${std.concreteDesign} | Free | BuildCalcPRO`,
    CA: `${calcName} | ${std.concreteDesign} | Free | BuildCalcPRO`,
    DE: `${calcName} | Eurocode | Kostenloser Rechner | BuildCalcPRO`,
    ROW: `${calcName} | Free Online Calculator | BuildCalcPRO`,
  };

  return titles[market] || titles.ROW;
}

// ─────────────────────────────────────────────────────────────
// Hreflang tags for international SEO
// ─────────────────────────────────────────────────────────────

type HrefLangTag = { hrefLang: string; href: string };

export function getHrefLangTags(calcCategory: string, calcSlug: string): HrefLangTag[] {
  const basePath = `/calculators/${calcCategory}/${calcSlug}`;

  const tags: HrefLangTag[] = [
    { hrefLang: 'en-US', href: `${BASE_URL}${basePath}?market=US` },
    { hrefLang: 'en-GB', href: `${BASE_URL}${basePath}?market=GB` },
    { hrefLang: 'en-IN', href: `${BASE_URL}${basePath}?market=IN` },
    { hrefLang: 'en-AU', href: `${BASE_URL}${basePath}?market=AU` },
    { hrefLang: 'en-AE', href: `${BASE_URL}${basePath}?market=AE` },
    { hrefLang: 'en-CA', href: `${BASE_URL}${basePath}?market=CA` },
    { hrefLang: 'de-DE', href: `${BASE_URL}${basePath}?market=DE` },
    { hrefLang: 'x-default', href: `${BASE_URL}${basePath}` },
  ];

  return tags;
}

// ─────────────────────────────────────────────────────────────
// Market-specific FAQ content (keyed by calc slug + market)
// ─────────────────────────────────────────────────────────────

type FAQEntry = { question: string; answer: string };

const MARKET_FAQ: Record<string, Record<MarketCode, FAQEntry[]>> = {
  'concrete-volume-calculator': {
    US: [
      { question: 'How many yards of concrete for a 20×20 slab?', answer: 'A 20×20 ft slab at 4 inches deep needs approximately 5 cubic yards of concrete (4.94 yd³ before wastage, ~5.2 yd³ with 5% wastage).' },
      { question: 'How much does a yard of concrete cost?', answer: 'Ready-mix concrete costs $125–$200 per cubic yard delivered in 2025, depending on location and strength (psi). NYC/LA averages $185–220/yd³.' },
    ],
    IN: [
      { question: 'How much cement for 100 sqft slab M20?', answer: 'For M20 grade (1:1.5:3), a 100 sqft slab at 150mm thickness needs approximately 5 bags of cement (250 kg), 0.42 m³ sand, and 0.83 m³ aggregate.' },
      { question: 'What is the rate of concrete per m³ in India?', answer: 'Ready-mix M20 concrete costs ₹4,800–6,500 per m³ depending on city. Site-mixed concrete costs ₹3,500–5,000 per m³ including labour.' },
    ],
    GB: [
      { question: 'How many bags of cement for a concrete slab?', answer: 'For C25/30 concrete per Eurocode 2, a 3m × 3m × 100mm slab needs approximately 36 bags (25 kg each) of cement, 0.5 m³ sand, and 0.8 m³ aggregate.' },
      { question: 'How much does concrete cost per m³ in the UK?', answer: 'Ready-mix concrete (C25/30) costs £120–160 per m³ delivered in 2025. London rates are typically 30-40% higher than national average.' },
    ],
    AE: [
      { question: 'What concrete grade is used in Dubai?', answer: 'C30/37 to C40/50 are common for structural work in Dubai per Municipality Code. High-rise buildings typically use C60/75 or higher.' },
    ],
    AU: [
      { question: 'How much concrete do I need in Australia?', answer: 'For a 3m × 3m slab at 100mm: 0.9 m³ of N25 or N32 concrete. Pre-mix delivery in Sydney costs A$280–360 per m³ (2025).' },
    ],
    CA: [
      { question: 'How many cubic meters for a garage slab?', answer: 'A standard single-car garage (12×20 ft / 3.6×6.1 m) at 4 inches (100mm) thick needs approximately 2.2 m³ of 25 MPa concrete.' },
    ],
    DE: [
      { question: 'Wie viel Beton brauche ich?', answer: 'Für eine 3×3 m Bodenplatte mit 15 cm Stärke benötigen Sie ca. 1,35 m³ C25/30 Beton. Transportbeton kostet 130–160 €/m³ (2025).' },
    ],
    ROW: [],
  },
  'slab-concrete-calculator': {
    US: [
      { question: 'What is the standard slab thickness in the US?', answer: '4 inches (100mm) for residential patios and walkways. 6 inches (150mm) for garages and driveways per IRC R506.' },
    ],
    IN: [
      { question: 'Minimum slab thickness as per IS 456?', answer: 'IS 456 recommends minimum 100mm for solid slabs. Standard residential slab: 125-150mm. Commercial: 150-200mm.' },
    ],
    GB: [
      { question: 'What thickness for a ground floor slab UK?', answer: 'Part A of Building Regulations: minimum 100mm for ground floor slabs, typically 150mm with mesh reinforcement for domestic buildings.' },
    ],
    AE: [], AU: [], CA: [], DE: [], ROW: [],
  },
};

export function getMarketFAQ(calcSlug: string, market: MarketCode): FAQEntry[] {
  return MARKET_FAQ[calcSlug]?.[market] || [];
}

// ─────────────────────────────────────────────────────────────
// Concrete grade equivalence display
// ─────────────────────────────────────────────────────────────

export const GRADE_EQUIVALENCE_TABLE = [
  { IS: 'M10', ACI: '1500 psi', Eurocode: 'C8/10',  AS: '-',    CSA: '10 MPa', fck: 10 },
  { IS: 'M15', ACI: '2200 psi', Eurocode: 'C12/15', AS: '-',    CSA: '15 MPa', fck: 15 },
  { IS: 'M20', ACI: '3000 psi', Eurocode: 'C20/25', AS: 'N20',  CSA: '20 MPa', fck: 20 },
  { IS: 'M25', ACI: '3600 psi', Eurocode: 'C25/30', AS: 'N25',  CSA: '25 MPa', fck: 25 },
  { IS: 'M30', ACI: '4400 psi', Eurocode: 'C30/37', AS: 'N32',  CSA: '30 MPa', fck: 30 },
  { IS: 'M35', ACI: '5000 psi', Eurocode: 'C35/45', AS: 'N40',  CSA: '35 MPa', fck: 35 },
  { IS: 'M40', ACI: '5800 psi', Eurocode: 'C40/50', AS: 'N40',  CSA: '40 MPa', fck: 40 },
];
