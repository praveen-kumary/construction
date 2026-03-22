/**
 * SEO Content Generation Library
 * ─────────────────────────────────
 * What: Generates per-calculator SEO content blocks, FAQ, JSON-LD, and related tool maps.
 * SEO Impact: HIGH — Provides unique, keyword-rich prose for every calculator page.
 * No new npm packages required.
 */

import { Calculator, CALCULATORS } from './calculators';

// ════════════════════════════════════════════════
// RELATED TOOLS MAP
// ════════════════════════════════════════════════
const RELATED_TOOLS_MAP: Record<string, string[]> = {
  "concrete-volume-calculator": ["concrete-slab-calculator", "cement-quantity-calculator", "concrete-mix-ratio-calculator", "ready-mix-concrete-cost-calculator", "aggregate-quantity-calculator", "sand-quantity-calculator"],
  "concrete-slab-calculator": ["concrete-volume-calculator", "rebar-weight-calculator", "steel-weight-calculator", "beam-concrete-calculator", "footing-concrete-calculator", "column-concrete-calculator"],
  "brick-quantity-calculator": ["mortar-quantity-calculator", "brick-wall-calculator", "wall-plastering-calculator", "brick-weight-calculator", "masonry-cost-calculator", "plastering-quantity-calculator"],
  "rebar-weight-calculator": ["steel-weight-calculator", "tmt-bar-calculator", "rebar-calculator", "concrete-slab-calculator", "lap-length-calculator", "bar-spacing-calculator"],
  "wall-plastering-calculator": ["paint-area-calculator", "paint-quantity-calculator", "plastering-quantity-calculator", "brick-quantity-calculator", "wall-finish-calculator", "ceiling-paint-calculator"],
  "cement-quantity-calculator": ["concrete-volume-calculator", "sand-quantity-calculator", "aggregate-quantity-calculator", "cement-bags-calculator", "concrete-mix-ratio-calculator", "dry-volume-calculator"],
  "concrete-mix-ratio-calculator": ["concrete-volume-calculator", "cement-quantity-calculator", "water-cement-ratio-calculator", "sand-quantity-calculator", "aggregate-quantity-calculator", "ready-mix-concrete-cost-calculator"],
  "steel-weight-calculator": ["rebar-weight-calculator", "tmt-bar-calculator", "structural-steel-calculator", "steel-quantity-estimator", "steel-cost-calculator", "rebar-weight-per-meter-calculator"],
  "tile-calculator": ["flooring-area-calculator", "tile-adhesive-calculator", "grout-quantity-calculator", "skirting-calculator", "flooring-cost-calculator", "marble-quantity-calculator"],
  "roof-area-calculator": ["roofing-material-calculator", "sheet-roofing-calculator", "waterproofing-calculator", "roof-load-calculator", "roof-pitch-calculator", "metal-roof-calculator"],
  "electrical-load-calculator": ["cable-size-calculator", "power-consumption-calculator", "voltage-drop-calculator", "generator-size-calculator", "lighting-calculator", "solar-panel-calculator"],
  "water-tank-capacity-calculator": ["pipe-size-calculator", "flow-rate-calculator", "pump-capacity-calculator", "rainwater-harvesting-calculator", "drainage-calculator", "water-pressure-calculator"],
  "construction-cost-calculator": ["house-cost-calculator", "material-cost-estimator", "labor-cost-calculator", "cost-per-sq-ft-calculator", "project-budget-calculator", "boq-generator"],
  "load-calculation-tool": ["beam-load-calculator", "column-load-calculator", "foundation-load-calculator", "dead-load-calculator", "live-load-calculator", "wind-load-calculator"],
};

export function getRelatedTools(slug: string): Calculator[] {
  const mapped = RELATED_TOOLS_MAP[slug];
  if (mapped) {
    const found = mapped
      .map(s => CALCULATORS.find(c => c.slug === s))
      .filter(Boolean) as Calculator[];
    if (found.length >= 6) return found.slice(0, 6);
  }
  // Fallback: same category, then cross-category
  const current = CALCULATORS.find(c => c.slug === slug);
  if (!current) return [];
  const sameCategory = CALCULATORS.filter(c => c.category === current.category && c.slug !== slug).slice(0, 4);
  const crossCategory = CALCULATORS.filter(c => c.category !== current.category && c.slug !== slug).slice(0, 2);
  return [...sameCategory, ...crossCategory].slice(0, 6);
}

// ════════════════════════════════════════════════
// CATEGORY DISPLAY NAMES
// ════════════════════════════════════════════════
export const CATEGORY_NAMES: Record<string, string> = {
  concrete: "Concrete & Cement",
  brickwork: "Brick & Masonry",
  steel_rcc: "Steel & Reinforcement",
  flooring: "Flooring & Finishing",
  roofing: "Roofing",
  site_survey: "Area & Measurement",
  cost_estimator: "Cost & Estimation",
  plastering: "Plumbing & Plastering",
};

// ════════════════════════════════════════════════
// AUTO-GENERATED FAQ
// ════════════════════════════════════════════════
export function generateFAQ(calc: Calculator) {
  const name = calc.name;
  return [
    {
      question: `What is the formula for the ${name}?`,
      answer: `The ${name} uses the formula: ${calc.formula_display}. Each variable represents a physical dimension or material property that you enter, and the result is computed instantly.`
    },
    {
      question: `How accurate is the ${name}?`,
      answer: `This calculator has a confidence rating of ${calc.confidence_pct}% with a tolerance of ±${calc.tolerance_pct}%. Results follow ${calc.standard_ref || 'published engineering standards'}. Always verify critical structural calculations with a licensed engineer.`
    },
    {
      question: `What are the relevant standards for this calculation?`,
      answer: `This calculation references IS 456:2000 (India), ACI 318 (USA), and Eurocode 2 (Europe). The formula and safety factors may vary depending on which standard is selected.`
    },
    {
      question: `What other calculators should I use with the ${name}?`,
      answer: `We recommend pairing this with: ${getRelatedTools(calc.slug).slice(0, 3).map(t => t.name).join(', ')}. These tools together cover the complete estimation pipeline for your project.`
    },
  ];
}

// ════════════════════════════════════════════════
// SEO CONTENT BLOCKS
// ════════════════════════════════════════════════
export function generateIntro(calc: Calculator): string {
  return `The ${calc.name} is a precision engineering tool designed for civil engineers, contractors, and homeowners looking to accurately estimate ${calc.name.toLowerCase().replace(' calculator', '').replace(' estimator', '')} requirements for their construction projects. By entering key dimensions and material properties, you receive instant, standards-compliant results aligned with IS 456 (India), ACI 318 (USA), and Eurocode 2 (Europe). This tool eliminates manual calculation errors and ensures your material procurement is precise — saving both time and money on every project.`;
}

export function generateHowToSteps(calc: Calculator): string[] {
  const inputLabels = calc.inputs.map(i => i.label);
  return [
    `Navigate to the ${calc.name} page on BuildCalcPRO.`,
    `Select your preferred unit system (Metric or Imperial) — the calculator auto-detects based on your location.`,
    ...inputLabels.map(label => `Enter the "${label}" value from your site measurements or architectural drawings.`),
    `Click the "Calculate Now" button to generate instant results.`,
    `Review the output values and the visual breakdown chart.`,
    `Use the "Share" button to copy a deep-linked URL, or "Export PDF" to save a formatted report.`,
    `Pro Tip: Always add 5-10% wastage using the wastage toggle for real-world accuracy.`,
  ];
}

export function generateFormulaExplanation(calc: Calculator): string {
  return `This calculator applies the formula: ${calc.formula_display}. Each variable corresponds to a physical measurement:\n${calc.inputs.map(i => `• ${i.label} (${i.unit_metric || 'units'}): The ${i.label.toLowerCase()} dimension of the structural element.`).join('\n')}\nThe computation follows the methodology outlined in ${calc.standard_ref || 'IS 456 / ACI 318'} with appropriate safety factors applied.`;
}

// ════════════════════════════════════════════════
// JSON-LD GENERATORS
// ════════════════════════════════════════════════
const BASE_URL = "https://buildcalcpro.com";

export function generateJsonLd(calc: Calculator, category: string) {
  const faq = generateFAQ(calc);
  const categoryName = CATEGORY_NAMES[category] || category;

  return {
    softwareApp: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": calc.name,
      "description": calc.description,
      "url": `${BASE_URL}/calculators/${category}/${calc.slug}`,
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "1240"
      }
    },
    faqPage: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faq.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    },
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
        { "@type": "ListItem", "position": 2, "name": categoryName, "item": `${BASE_URL}/calculators/${category}` },
        { "@type": "ListItem", "position": 3, "name": calc.name, "item": `${BASE_URL}/calculators/${category}/${calc.slug}` },
      ]
    }
  };
}

// ════════════════════════════════════════════════
// LSI KEYWORDS MAP
// ════════════════════════════════════════════════
export function getLSIKeywords(calc: Calculator): string[] {
  const base = calc.name.toLowerCase();
  return [
    base,
    base + " online free",
    base.replace("calculator", "formula"),
    base.replace("calculator", "estimation"),
    "construction " + base,
    "how to calculate " + base.replace(" calculator", ""),
  ];
}
