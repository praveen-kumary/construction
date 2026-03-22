import React from "react";
import { CALCULATORS } from "@/lib/calculators";
import { REGIONAL_MULTIPLIERS } from "@/lib/regional-multipliers";
import Link from "next/link";
import cards from "@/styles/cards.module.css";

export async function generateStaticParams() {
  return Object.keys(REGIONAL_MULTIPLIERS).map(country => ({ country: country.toLowerCase() }));
}

const COUNTRY_NAMES: Record<string, string> = {
  in: "India", us: "United States", ae: "UAE", gb: "United Kingdom",
  ng: "Nigeria", sa: "Saudi Arabia", au: "Australia", za: "South Africa",
  ke: "Kenya", de: "Germany"
};

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const resolvedParams = await params;
  const name = COUNTRY_NAMES[resolvedParams.country] || resolvedParams.country.toUpperCase();
  return {
    title: `Construction Calculators & Material Rates in ${name} | BuildCalcPRO`,
    description: `Free construction calculators optimized for ${name}. View live material rates, local building codes, and generate exact project estimates.`
  };
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const resolvedParams = await params;
  const name = COUNTRY_NAMES[resolvedParams.country] || resolvedParams.country.toUpperCase();

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <nav style={{ display: 'flex', gap: 'var(--sp-2)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--sp-6)' }}>
        <Link href="/" style={{ color: 'var(--text-tertiary)' }}>Home</Link>
        <span style={{ color: 'var(--text-disabled)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>{name}</span>
      </nav>

      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Construction Estimator for {name}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-md)', marginTop: 'var(--sp-2)', lineHeight: 1.6 }}>
          Live regional material rates, 150+ calculators, and code-compliance specific to {name}.
        </p>
      </header>

      <section>
        <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 'var(--sp-5)' }}>Top Construction Calculators in {name}</h2>
        <div className={cards.cardsGrid}>
          {CALCULATORS.slice(0, 10).map(calc => (
            <Link key={calc.id} href={`/calculators/${calc.category}/${calc.slug}`} className={cards.card}>
              <div className={cards.cardHeader}>
                <div className={cards.cardIcon}>
                  <span style={{ fontSize: '1.2rem' }}>{calc.emoji}</span>
                </div>
                <span className={`${cards.cardBadge} ${cards.badgeConcrete}`}>{calc.category}</span>
              </div>
              <div className={cards.cardBody}>
                <h3 className={cards.cardTitle}>{calc.name}</h3>
                <p className={cards.cardDesc}>{calc.description.substring(0, 80)}...</p>
              </div>
              <div className={cards.cardFooter}>
                <div className={cards.cardTags}>
                  <span className={cards.tag}>{calc.confidence_pct}%</span>
                </div>
                <span className={cards.cardCta}>Open →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
