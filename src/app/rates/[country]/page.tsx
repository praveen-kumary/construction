import React from 'react';
import { REGIONAL_MULTIPLIERS } from '@/lib/regional-multipliers';
import { notFound } from 'next/navigation';

const COUNTRY_NAMES: Record<string, string> = {
  in: "India", us: "United States", ae: "UAE", gb: "United Kingdom",
  ng: "Nigeria", sa: "Saudi Arabia", au: "Australia", za: "South Africa",
  ke: "Kenya", de: "Germany"
};

const MATERIAL_DATA: { name: string, slug: keyof typeof REGIONAL_MULTIPLIERS['IN'] }[] = [
  { name: "Portland Cement (50kg)", slug: "cement" },
  { name: "Steel Rebar (per Ton)", slug: "steel" },
  { name: "River Sand (per cu.m)", slug: "sand" },
  { name: "Red Bricks (per 1000)", slug: "brick" }
];

export async function generateStaticParams() {
  return Object.keys(REGIONAL_MULTIPLIERS).map(country => ({ country: country.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const resolved = await params;
  const name = COUNTRY_NAMES[resolved.country] || resolved.country.toUpperCase();
  return {
    title: `Construction Material Rate Benchmarks in ${name} | 2026 Reference Guide`,
    description: `Review benchmark construction cost multipliers for cement, steel, and sand in ${name}. Includes reference trend illustrations and planning guidance.`
  };
}

export default async function RatesPage({ params }: { params: Promise<{ country: string }> }) {
  const resolved = await params;
  const iso = resolved.country;
  const name = COUNTRY_NAMES[iso] || iso.toUpperCase();
  const index = REGIONAL_MULTIPLIERS[iso];

  if (!index) return notFound();

  const renderSparkline = (seed: number) => {
    const points = Array.from({ length: 30 }).map((_, i) => {
      const y = 20 + Math.sin(i * seed) * 15 + ((i * seed) % 2 === 0 ? 2 : -2);
      return `${i * 5},${y}`;
    }).join(' ');

    const endY = points.split(' ').pop()?.split(',')[1];
    const trendColor = Number(endY) < 20 ? 'var(--accent-green)' : 'var(--accent-red)';

    return (
      <svg width="150" height="40" viewBox="0 0 150 40" fill="none" style={{ overflow: 'visible' }}>
        <polyline points={points} stroke={trendColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="145" cy={endY} r="3" fill={trendColor} />
      </svg>
    );
  };

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Live Material Rates in {name}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-md)', marginTop: 'var(--sp-2)' }}>Benchmark planning multipliers for regional estimating. Trend graphics are illustrative reference curves, not exchange-traded live feeds.</p>
      </header>

      <div style={{ background: 'var(--bg-surface)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--bg-elevated)' }}>
              <th style={{ padding: 'var(--sp-4)', color: 'var(--text-secondary)', fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Material</th>
              <th style={{ padding: 'var(--sp-4)', color: 'var(--text-secondary)', fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Local Cost Index</th>
              <th style={{ padding: 'var(--sp-4)', color: 'var(--text-secondary)', fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>90-Day Trend</th>
              <th style={{ padding: 'var(--sp-4)', color: 'var(--text-secondary)', fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {MATERIAL_DATA.map((mat, idx) => (
              <tr key={mat.slug} style={{ borderTop: '1px solid var(--border-faint)' }}>
                <td style={{ padding: 'var(--sp-4)', fontWeight: 600, color: 'var(--text-primary)', fontSize: 'var(--text-sm)' }}>{mat.name}</td>
                <td style={{ padding: 'var(--sp-4)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>{(index[mat.slug] * 1.0).toFixed(2)}x Base Rate</td>
                <td style={{ padding: 'var(--sp-4)' }}>{renderSparkline(idx + 1)}</td>
                <td style={{ padding: 'var(--sp-4)' }}>
                  <span style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)', padding: '4px 10px', borderRadius: 'var(--r-full)', fontSize: 'var(--text-2xs)', fontWeight: 600 }}>Reference</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 'var(--sp-8)', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--sp-4)', fontSize: 'var(--text-sm)' }}>Are you a contractor in {name}?</p>
        <button style={{ padding: 'var(--sp-3) var(--sp-5)', background: 'var(--accent-purple-dim)', color: 'var(--accent-purple)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 'var(--r-md)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer' }}>Request Source Review</button>
      </div>
    </div>
  );
}
