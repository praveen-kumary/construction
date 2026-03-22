import React from 'react';
import Link from 'next/link';

const GUIDES = [
  { slug: "how-to-calculate-concrete-slab", title: "How to estimate materials for a Concrete Slab", category: "Concrete" },
  { slug: "understanding-steel-ratios-rcc", title: "Understanding Steel ratios in RCC Structures", category: "Steel" },
  { slug: "cost-to-build-3bhk-india", title: "Cost to build a 3BHK house in India 2026", category: "Estimates" },
  { slug: "is-456-explained-contractors", title: "IS 456 Explained for Contractors", category: "Standards" },
  { slug: "brick-vs-block-cost-comparison", title: "Brick vs AAC Block: Cost Analysis", category: "Masonry" },
  { slug: "plastering-mix-ratios", title: "Best Mix Ratios for Wall Plastering", category: "Finishing" },
  { slug: "foundation-depth-soil-types", title: "Foundation Depths for different Soil Types", category: "Excavation" },
  { slug: "calculating-tile-wastage", title: "How to accurately calculate Tile Wastage", category: "Finishing" },
  { slug: "saving-costs-on-cement", title: "7 Proven ways to save costs on Cement", category: "Cost Saving" },
  { slug: "using-ai-for-boq", title: "Using AI to generate complete BOQs instantly", category: "Technology" },
];

export async function generateStaticParams() {
  return GUIDES.map(g => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolved = await params;
  const guide = GUIDES.find(g => g.slug === resolved.slug);
  return {
    title: `${guide?.title} | BuildCalcPRO Guides`,
    description: `Expert construction guide: ${guide?.title}. Learn best practices, material estimation, and local standards.`
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolved = await params;
  const guide = GUIDES.find(g => g.slug === resolved.slug);

  if (!guide) return <div>Guide not found</div>;

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <nav style={{ display: 'flex', gap: 'var(--sp-2)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--sp-6)' }}>
        <Link href="/" style={{ color: 'var(--text-tertiary)' }}>Home</Link>
        <span style={{ color: 'var(--text-disabled)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>Guides</span>
      </nav>

      <article style={{ maxWidth: 800, background: 'var(--bg-surface)', padding: 'var(--sp-8)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)' }}>
        <span style={{ color: 'var(--accent-blue)', fontWeight: 600, textTransform: 'uppercase', fontSize: 'var(--text-xs)', letterSpacing: '0.06em' }}>{guide.category} Guide</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', color: 'var(--text-primary)', marginTop: 'var(--sp-2)', marginBottom: 'var(--sp-6)', fontWeight: 700, lineHeight: 1.2 }}>{guide.title}</h1>

        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 'var(--text-md)' }}>
          <p>This is a programmatic SEO guide placeholder for: <strong>{guide.title}</strong>.</p>
          <p>In the production system, this module reads directly from heavily optimized MDX files natively hydrated with interactive calculator sub-components embedded directly into the article flow.</p>

          <div style={{ background: 'var(--bg-elevated)', padding: 'var(--sp-6)', borderRadius: 'var(--r-lg)', marginTop: 'var(--sp-6)', borderLeft: '3px solid var(--accent-blue)' }}>
            <h3 style={{ marginTop: 0, color: 'var(--text-primary)', fontSize: 'var(--text-lg)' }}>Try the connected calculator</h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Stop doing manual math. Use our engineered tool specifically built for this workflow.</p>
            <Link href="/calculators/concrete/concrete-volume-calculator" style={{ display: 'inline-block', marginTop: 'var(--sp-4)', padding: 'var(--sp-3) var(--sp-5)', background: 'var(--accent-blue)', color: '#fff', borderRadius: 'var(--r-md)', fontSize: 'var(--text-sm)', fontWeight: 600, textDecoration: 'none' }}>Open Calculator Engine →</Link>
          </div>
        </div>
      </article>
    </div>
  );
}
