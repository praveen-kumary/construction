import React from 'react';
import { STANDARDS } from '@/lib/standards';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  return STANDARDS.map(std => ({ code: std.code }));
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }) {
  const resolved = await params;
  const std = STANDARDS.find(s => s.code === resolved.code);
  if (!std) return {};
  return {
    title: `${std.name} | Complete Reference & Construction Calculators`,
    description: `Learn how ${std.name} applies to modern construction in ${std.region}. Free compliant concrete and structural calculators.`
  };
}

export default async function StandardPage({ params }: { params: Promise<{ code: string }> }) {
  const resolved = await params;
  const std = STANDARDS.find(s => s.code === resolved.code);

  if (!std) return notFound();

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <nav style={{ display: 'flex', gap: 'var(--sp-2)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--sp-6)' }}>
        <Link href="/" style={{ color: 'var(--text-tertiary)' }}>Home</Link>
        <span style={{ color: 'var(--text-disabled)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>Standards</span>
      </nav>

      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <span style={{ display: 'inline-block', background: 'var(--accent-blue)', color: '#fff', padding: '4px 12px', borderRadius: 'var(--r-full)', fontSize: 'var(--text-xs)', fontWeight: 600, marginBottom: 'var(--sp-4)' }}>{std.region} Building Code</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--text-primary)', margin: 0, marginBottom: 'var(--sp-3)' }}>{std.name} Complete Reference</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-md)', margin: 0, maxWidth: 800, lineHeight: 1.6 }}>{std.description}</p>
      </header>

      <section style={{ marginBottom: 'var(--sp-10)' }}>
        <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--sp-4)', color: 'var(--text-primary)', fontWeight: 700 }}>Key Topics Covered in {std.name}</h2>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--sp-4)', listStyle: 'none', padding: 0 }}>
          {std.topics.map(topic => (
            <li key={topic} style={{ background: 'var(--bg-surface)', padding: 'var(--sp-5)', borderRadius: 'var(--r-lg)', border: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: 'var(--text-xl)', display: 'block', marginBottom: 'var(--sp-2)' }}>📘</span>
              <strong style={{ color: 'var(--text-primary)', fontSize: 'var(--text-sm)' }}>{topic}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: 'var(--sp-10)', background: 'var(--bg-elevated)', padding: 'var(--sp-8)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)' }}>
        <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--sp-3)', color: 'var(--text-primary)', fontWeight: 700, marginTop: 0 }}>Compliant Calculators</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
          All BuildCalcPRO concrete and structural calculators automatically adhere to <strong>{std.name}</strong> guidelines when accessed from {std.region}.
        </p>
        <div style={{ marginTop: 'var(--sp-5)' }}>
          <Link href="/calculators/concrete/concrete-volume-calculator" style={{ display: 'inline-block', padding: 'var(--sp-3) var(--sp-5)', background: 'var(--accent-blue)', color: '#fff', borderRadius: 'var(--r-md)', fontSize: 'var(--text-sm)', fontWeight: 600, textDecoration: 'none' }}>Open Concrete Tools →</Link>
        </div>
      </section>
    </div>
  );
}
