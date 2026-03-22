import React from 'react';

export const metadata = {
  title: "Telemetry Dashboard | BuildCalcPRO",
  robots: "noindex, nofollow"
};

export default function TelemetryDashboard() {
  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Telemetry &amp; Insights</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-md)', marginTop: 'var(--sp-2)' }}>Privacy-first aggregated usage metrics. Zero tracking cookies.</p>
      </header>
      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--sp-6)' }}>
        <div style={{ background: 'var(--bg-surface)', padding: 'var(--sp-6)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)' }}>
          <h3 style={{ margin: '0 0 var(--sp-4) 0', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>AI Decomposer Calls</h3>
          <p style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, margin: 0, color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}>12,450</p>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--sp-2)' }}>Last 30 Days (Global)</p>
        </div>
        <div style={{ background: 'var(--bg-surface)', padding: 'var(--sp-6)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)' }}>
          <h3 style={{ margin: '0 0 var(--sp-4) 0', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Top Calculator</h3>
          <p style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>Concrete Slab Volume</p>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--sp-2)' }}>45% of total tool usage</p>
        </div>
        <div style={{ background: 'var(--bg-surface)', padding: 'var(--sp-6)', borderRadius: 'var(--r-xl)', border: '1px solid var(--border-subtle)' }}>
          <h3 style={{ margin: '0 0 var(--sp-4) 0', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Crowdsource Contributions</h3>
          <p style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, margin: 0, color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}>843</p>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--sp-2)' }}>Verified Price Submissions</p>
        </div>
      </main>
    </div>
  );
}
