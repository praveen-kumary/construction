'use client';

/* page.tsx
   Dashboard landing page with category filters and calculator card grid.
   Dependencies: AUTO_CALCULATORS, CalculatorCard, dashboard.module.css, icons/index.ts. */

import React, { useMemo, useState } from "react";
import CalculatorCard from "@/components/CalculatorCard";
import { CATEGORY_ICONS } from "@/components/icons";
import { AUTO_CALCULATORS } from "@/lib/auto-calculators";
import dashboard from "@/styles/dashboard.module.css";

const CATEGORY_META = [
  { id: "all", name: "All" },
  { id: "concrete", name: "Concrete" },
  { id: "brickwork", name: "Masonry" },
  { id: "steel_rcc", name: "Steel" },
  { id: "roofing", name: "Roofing" },
  { id: "earthwork", name: "Earthwork" },
  { id: "plumbing", name: "Plumbing" },
  { id: "electrical", name: "Electrical" },
  { id: "hvac", name: "HVAC" },
  { id: "structural", name: "Structural" },
  { id: "cost_estimator", name: "Cost" },
  { id: "painting", name: "Painting" },
  { id: "site_survey", name: "Survey" },
] as const;

const CATEGORY_COLORS: Record<string, string> = {
  concrete: "var(--cat-concrete)",
  brickwork: "var(--cat-masonry)",
  steel_rcc: "var(--cat-steel)",
  flooring: "var(--cat-flooring)",
  roofing: "var(--cat-roofing)",
  earthwork: "var(--cat-earthwork)",
  plumbing: "var(--cat-plumbing)",
  electrical: "var(--cat-electrical)",
  hvac: "var(--cat-hvac)",
  structural: "var(--cat-structural)",
  cost_estimator: "var(--cat-cost)",
  painting: "var(--cat-painting)",
  site_survey: "var(--cat-survey)",
  plastering: "var(--cat-painting)",
};

export default function DashboardPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    if (activeCategory === "all") {
      return AUTO_CALCULATORS;
    }

    return AUTO_CALCULATORS.filter((calc) => calc.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className={dashboard.page}>
      <header className={dashboard.pageHeader}>
        <h1 className={dashboard.pageTitle}>Engineering calculators, organised for real project work.</h1>
        <p className={dashboard.pageSubtitle}>
          Estimate quantities, compare material systems, and move from rough planning to procurement-ready numbers.
        </p>
      </header>

      <div className={dashboard.filterTabs}>
        {CATEGORY_META.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`${dashboard.filterTab} ${activeCategory === category.id ? dashboard.filterTabActive : ""}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {filtered.length ? (
        <div className={dashboard.gridWrap}>
          <div className={dashboard.cardGrid}>
            {filtered.map((calc) => {
              const categoryLabel = CATEGORY_META.find((entry) => entry.id === calc.category)?.name || calc.category;
              const Icon = CATEGORY_ICONS[calc.category as keyof typeof CATEGORY_ICONS];
              return (
                <CalculatorCard
                  key={calc.id}
                  href={`/calculators/${calc.category}/${calc.slug}`}
                  title={calc.name}
                  description={calc.description || calc.desc || "Construction calculator"}
                  category={categoryLabel}
                  standard={calc.standard_ref || calc.stdRef || "Standard"}
                  icon={Icon ? <Icon size={16} strokeWidth={1.5} aria-hidden={true} /> : null}
                  dotColor={CATEGORY_COLORS[calc.category] || "var(--accent)"}
                />
              );
            })}
          </div>
        </div>
      ) : (
        <div className={dashboard.emptyState}>
          <p>No calculators in this category yet.</p>
        </div>
      )}
    </div>
  );
}
