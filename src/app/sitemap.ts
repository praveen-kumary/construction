/**
 * Dynamic Sitemap Generator
 * ─────────────────────────
 * What: Generates XML sitemap covering all routes.
 * SEO Impact: HIGH — Discovery & indexation of all 155+ calculator pages.
 * No new npm packages needed.
 */

import { MetadataRoute } from "next";
import { CALCULATORS } from "@/lib/calculators";

const BASE_URL = "https://buildcalcpro.com";

const COUNTRIES = ["in", "ae", "us", "gb", "au", "ng", "sa", "za", "ke", "de"];
const GUIDE_SLUGS = [
  "how-to-calculate-concrete-slab",
  "understanding-steel-ratios-rcc",
  "cost-to-build-3bhk-india",
  "is-456-explained-contractors",
  "brick-vs-block-cost-comparison",
  "plastering-mix-ratios",
  "foundation-depth-soil-types",
  "calculating-tile-wastage",
  "saving-costs-on-cement",
  "using-ai-for-boq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Homepage
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/dashboard`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  // All 155 calculator pages
  const calculatorPages: MetadataRoute.Sitemap = CALCULATORS.map((calc) => ({
    url: `${BASE_URL}/calculators/${calc.category}/${calc.slug}`,
    lastModified: calc.last_audited || now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Comparison pages (permutations of first 10 tools)
  const comparePages: MetadataRoute.Sitemap = [];
  const topTools = CALCULATORS.slice(0, 10);
  for (let i = 0; i < topTools.length; i++) {
    for (let j = i + 1; j < topTools.length; j++) {
      comparePages.push({
        url: `${BASE_URL}/compare/${topTools[i].slug}/vs/${topTools[j].slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  // Rates pages
  const ratesPages: MetadataRoute.Sitemap = COUNTRIES.map((country) => ({
    url: `${BASE_URL}/rates/${country}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));

  // Guide pages
  const guidePages: MetadataRoute.Sitemap = GUIDE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/guides/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...calculatorPages, ...comparePages, ...ratesPages, ...guidePages];
}
