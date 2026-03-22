import React from 'react';
import { CALCULATORS } from '@/lib/calculators';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  const params: { toolA: string, toolB: string }[] = [];
  const top = CALCULATORS.slice(0, 10);
  for (let i = 0; i < top.length; i++) {
    for (let j = i + 1; j < top.length; j++) {
      params.push({ toolA: top[i].slug, toolB: top[j].slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ toolA: string, toolB: string }> }) {
  const resolved = await params;
  const toolA = CALCULATORS.find(c => c.slug === resolved.toolA);
  const toolB = CALCULATORS.find(c => c.slug === resolved.toolB);
  if (!toolA || !toolB) return {};
  return {
    title: `${toolA.name} vs ${toolB.name} | BuildCalcPRO Comparisons`,
    description: `Which is better for your project: ${toolA.name} or ${toolB.name}? Compare inputs, accuracy, standard compliance, and cost impact.`
  };
}

export default async function ComparePage({ params }: { params: Promise<{ toolA: string, toolB: string }> }) {
  const resolved = await params;
  const toolA = CALCULATORS.find(c => c.slug === resolved.toolA);
  const toolB = CALCULATORS.find(c => c.slug === resolved.toolB);
  if (!toolA || !toolB) return notFound();

  const renderTool = (tool: typeof toolA) => tool && (
    <div style={{ background: 'var(--bg-surface)', padding: 'var(--sp-6)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)' }}>
      <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--sp-4)', color: 'var(--text-primary)' }}>{tool.name}</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--sp-5)', minHeight: 60, fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{tool.description}</p>

      <h4 style={{ color: 'var(--text-secondary)', marginBottom: 'var(--sp-2)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Required Inputs</h4>
      <ul style={{ paddingLeft: 'var(--sp-5)', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
        {tool.inputs.map(i => <li key={i.id} style={{ padding: '2px 0' }}>{i.label}</li>)}
      </ul>

      <div style={{ marginTop: 'var(--sp-6)', display: 'flex', gap: 'var(--sp-3)' }}>
        <span style={{ background: 'var(--accent-blue-dim)', color: 'var(--accent-blue)', padding: '4px 10px', borderRadius: 'var(--r-full)', fontSize: 'var(--text-2xs)', fontWeight: 600 }}>{tool.confidence_pct}% Accuracy</span>
        <span style={{ background: 'var(--bg-elevated)', color: 'var(--text-tertiary)', padding: '4px 10px', borderRadius: 'var(--r-full)', fontSize: 'var(--text-2xs)', fontWeight: 600, border: '1px solid var(--border-faint)' }}>{tool.standard_ref}</span>
      </div>

      <div style={{ marginTop: 'var(--sp-6)' }}>
        <Link href={`/calculators/${tool.category}/${tool.slug}`} style={{ display: 'inline-block', padding: 'var(--sp-3) var(--sp-5)', background: 'var(--accent-blue)', color: '#fff', borderRadius: 'var(--r-md)', fontSize: 'var(--text-sm)', fontWeight: 600, textDecoration: 'none' }}>Open Calculator →</Link>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <nav style={{ display: 'flex', gap: 'var(--sp-2)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--sp-6)' }}>
        <Link href="/" style={{ color: 'var(--text-tertiary)' }}>Home</Link>
        <span style={{ color: 'var(--text-disabled)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>Compare</span>
      </nav>

      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{toolA.name} vs {toolB.name}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-md)', marginTop: 'var(--sp-2)' }}>Detailed engineering and output comparison for construction estimating.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--sp-6)' }}>
        {renderTool(toolA)}
        {renderTool(toolB)}
      </div>
    </div>
  );
}
