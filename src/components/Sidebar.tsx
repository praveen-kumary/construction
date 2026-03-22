/* Sidebar.tsx
   Primary shell navigation with category accordion and tool links.
   Dependencies: Logo, icons/index.ts, auto-calculators, sidebar.module.css. */

'use client';

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { CATEGORY_ICONS, ChevronRight, Globe, Search, Settings, Sparkles } from "@/components/icons";
import { AUTO_CALCULATORS } from "@/lib/auto-calculators";
import type { CalcCategory } from "@/lib/types";
import s from "@/styles/sidebar.module.css";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const CATEGORY_META: Record<CalcCategory, { label: string; dot: string }> = {
  concrete: { label: "Concrete & Cement", dot: "var(--cat-concrete)" },
  brickwork: { label: "Brick & Masonry", dot: "var(--cat-masonry)" },
  steel_rcc: { label: "Steel & Rebar", dot: "var(--cat-steel)" },
  plastering: { label: "Plastering", dot: "var(--cat-painting)" },
  flooring: { label: "Flooring & Tiles", dot: "var(--cat-flooring)" },
  roofing: { label: "Roofing", dot: "var(--cat-roofing)" },
  earthwork: { label: "Earthwork", dot: "var(--cat-earthwork)" },
  painting: { label: "Painting", dot: "var(--cat-painting)" },
  plumbing: { label: "Plumbing", dot: "var(--cat-plumbing)" },
  electrical: { label: "Electrical", dot: "var(--cat-electrical)" },
  hvac: { label: "HVAC", dot: "var(--cat-hvac)" },
  structural: { label: "Structural", dot: "var(--cat-structural)" },
  cost_estimator: { label: "Cost Estimation", dot: "var(--cat-cost)" },
  site_survey: { label: "Survey", dot: "var(--cat-survey)" },
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({
    concrete: true,
    steel_rcc: true,
  });

  const grouped = useMemo(() => {
    return AUTO_CALCULATORS.reduce<Record<string, typeof AUTO_CALCULATORS>>((acc, calc) => {
      const category = calc.category;
      if (!acc[category]) acc[category] = [];
      acc[category].push(calc);
      return acc;
    }, {});
  }, []);

  return (
    <aside className={`${s.sidebar} ${isOpen ? s.sidebarOpen : ""} sidebar`}>
      <div className={s.sidebarTop}>
        <Logo />
      </div>

      <button type="button" className={s.sidebarSearch}>
        <Search size={13} strokeWidth={1.5} aria-hidden={true} />
        <span>Quick Find</span>
        <kbd className={s.searchKbd}>⌘K</kbd>
      </button>

      <nav className={s.sidebarNav}>
        <span className={s.sectionLabel}>Categories</span>

        {Object.entries(CATEGORY_META).map(([category, meta]) => {
          const items = grouped[category] || [];
          if (!items.length) return null;

          const Icon = CATEGORY_ICONS[category as keyof typeof CATEGORY_ICONS];
          const isOpenCat = Boolean(openCats[category]);

          return (
            <div key={category}>
              <button
                type="button"
                className={`${s.categoryTrigger} ${isOpenCat ? s.categoryTriggerOpen : ""}`}
                onClick={() => setOpenCats((current) => ({ ...current, [category]: !current[category] }))}
              >
                <span className={s.categoryIcon}>
                  <Icon size={16} strokeWidth={1.5} aria-hidden={true} />
                </span>
                <span className={s.categoryLabel}>{meta.label}</span>
                <span className={s.categoryCount}>{items.length}</span>
                <ChevronRight
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden={true}
                  className={`${s.chevron} ${isOpenCat ? s.chevronOpen : ""}`}
                />
              </button>

              <div className={`${s.toolList} ${isOpenCat ? s.toolListOpen : ""}`}>
                {items.slice(0, 12).map((item) => {
                  const href = `/calculators/${item.category}/${item.slug}`;
                  const active = pathname === href;

                  return (
                    <Link
                      key={item.id}
                      href={href}
                      className={`${s.toolItem} ${active ? s.toolActive : ""}`}
                      onClick={() => {
                        if (window.innerWidth < 768) onClose();
                      }}
                    >
                      <span className={s.toolDot} style={{ background: meta.dot }} />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className={s.sidebarFooter}>
        <button type="button" className={s.aiButton}>
          <Sparkles size={16} strokeWidth={1.5} aria-hidden={true} />
          <span>AI Decomposer</span>
        </button>
        <div className={s.locationRow}>
          <div className={s.footerMeta}>
            <Globe size={13} strokeWidth={1.5} aria-hidden={true} />
            <span>Global workspace</span>
          </div>
          <Settings size={13} strokeWidth={1.5} aria-hidden={true} />
        </div>
      </div>
    </aside>
  );
}
