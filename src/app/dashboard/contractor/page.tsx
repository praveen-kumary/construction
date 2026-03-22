import React from 'react';

export const metadata = {
  title: "Contractor Lead Dashboard | BuildCalcPRO"
};

export default function ContractorDashboard() {
  const MOCK_LEADS = [
    { id: "L-2941", type: "Residential", location: "Bangalore", value: "₹45L", status: "New", match: "98%" },
    { id: "L-1922", type: "Commercial Slab", location: "Mumbai", value: "₹1.2Cr", status: "Bidding", match: "85%" }
  ];

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'var(--sp-8) var(--sp-6)' }}>
      <header style={{ marginBottom: 'var(--sp-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>Contractor Lead Hub</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-md)', marginTop: 'var(--sp-2)' }}>Receive highly-qualified, AI-decomposed project leads directly from homeowners in your region.</p>
      </header>
      <main>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-6)' }}>
          <h2 style={{ color: 'var(--text-primary)', margin: 0 }}>Your Active Leads</h2>
          <span style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)', padding: '4px 12px', borderRadius: 'var(--r-full)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
            Trust Score: 4.8/5
          </span>
        </div>
        <div style={{ display: 'grid', gap: 'var(--sp-4)' }}>
          {MOCK_LEADS.map(lead => (
            <div key={lead.id} style={{ background: 'var(--bg-surface)', padding: 'var(--sp-5)', borderRadius: 'var(--r-lg)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 var(--sp-2) 0', color: 'var(--text-primary)', fontSize: 'var(--text-md)' }}>{lead.type} <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', fontWeight: 400 }}>| {lead.location}</span></h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Estimated Value: <strong>{lead.value}</strong> • AI Match: {lead.match}</p>
              </div>
              <button style={{ padding: 'var(--sp-2) var(--sp-4)', background: 'var(--accent-blue)', color: '#fff', border: 'none', borderRadius: 'var(--r-md)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer' }}>View Detailed BOQ →</button>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 'var(--sp-8)', padding: 'var(--sp-6)', background: 'var(--bg-surface)', borderRadius: 'var(--r-xl)', border: '1px dashed var(--accent-purple)' }}>
          <h3 style={{ marginTop: 0, color: 'var(--text-primary)' }}>Upgrade to Pro ($99/mo)</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Unlock White-Label PDF exports, CRM integrations, and Priority Lead Routing.</p>
          <button style={{ padding: 'var(--sp-3) var(--sp-5)', background: 'var(--accent-purple-dim)', color: 'var(--accent-purple)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 'var(--r-md)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer' }}>Upgrade Now</button>
        </div>
      </main>
    </div>
  );
}
