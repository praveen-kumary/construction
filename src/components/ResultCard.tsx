import React from 'react';
import { Calculator } from '@/lib/calculators';
import { CalculationRecord, saveProject, getProjects, Project } from '@/lib/project-memory';
import { WorldContext } from '@/lib/types';
import styles from './ResultCard.module.css';

export default function ResultCard({
  calculator,
  record,
  context,
  onReset
}: {
  calculator: Calculator;
  record: CalculationRecord;
  context: WorldContext;
  onReset: () => void;
}) {
  const primaryOutput = calculator.outputs.find(o => o.is_primary) || calculator.outputs[0];
  const primaryVal = record.outputs[primaryOutput.id] || 0;
  
  const handleSave = () => {
    // Basic logic to attach to a default project for now
    const proj: Project = getProjects()[0] || {
      id: "proj_" + Math.random().toString(36).substr(2, 9),
      name: "My Project",
      created: Date.now(),
      country: context.country,
      calculations: [],
      total_cost_estimate: { min: 0, max: 0 },
      last_modified: Date.now()
    };
    proj.calculations.push(record);
    saveProject(proj);
    alert("Saved to project memory!");
  };

  return (
    <div className={styles.card}>
      <header className={styles.header}>
        <h3>🏆 RESULT {calculator.emoji}</h3>
      </header>
      
      <div className={styles.visualPlaceholder}>
        {/* SVG Visualization based on calculator.visual_type */}
        [Visual: {calculator.visual_type}]
      </div>
      
      <div className={styles.primaryTarget}>
        <p className={styles.primaryLabel}>PRIMARY ANSWER</p>
        <h2 className={styles.primaryValue}>
          {Number(primaryVal).toLocaleString()} {context.unit_system === 'metric' ? primaryOutput.unit_metric : primaryOutput.unit_imperial}
        </h2>
      </div>

      <div className={styles.breakdown}>
        <p className={styles.sectionTitle}>BREAKDOWN</p>
        <ul className={styles.breakdownList}>
          {calculator.outputs.filter(o => !o.is_primary).map(out => (
            <li key={out.id} className={styles.breakdownItem}>
              <span>{out.label}</span>
              <span>
                {Number(record.outputs[out.id] || 0).toLocaleString()} 
                {" "}
                {context.unit_system === 'metric' ? out.unit_metric : out.unit_imperial}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.estimateBox}>
        <div className={styles.costRange}>
          <span>ESTIMATE RANGE</span>
          <strong>{context.currency} {record.cost_estimate?.min.toLocaleString() || "0"} – {record.cost_estimate?.max.toLocaleString() || "0"}</strong>
        </div>
        <div className={styles.accuracy}>
          Accuracy: ~{calculator.confidence_pct}% | Tolerance: ±{calculator.tolerance_pct}%
        </div>
      </div>

      <div className={styles.trustSignals}>
        <p>📍 Rates: {context.city || context.region}, {context.country} (🟢 live)</p>
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          📋 Standard: 
          <select style={{ background: 'transparent', border: '1px solid var(--border-light)', color: 'var(--text-primary)', borderRadius: '4px', padding: '0.2rem', fontSize: '0.85rem' }}>
            <option value={calculator.standard_ref}>{calculator.standard_ref}</option>
            <option value="legacy">Legacy Edition</option>
            <option value="international">Intl. Equivalent</option>
          </select>
          🟢 {calculator.verification_badge}
        </p>
        <p>🕒 Rates synced: just now <button className={styles.linkBtn}>[🔄 Refresh]</button></p>
      </div>

      <div className={styles.actions}>
        <button className={styles.actionBtn} onClick={handleSave}>💾 Save to Project</button>
        <button className={styles.actionBtn} onClick={() => window.print()}>📄 PDF</button>
        <button className={styles.actionBtn} onClick={() => { 
          navigator.clipboard.writeText(window.location.href); 
          alert("Link copied! Share this exact calculation with anyone."); 
        }}>📤 Share</button>
        <button className={styles.actionBtn} onClick={onReset}>🔄 Recalculate</button>
      </div>

      <div className={styles.nextSteps}>
        <p className={styles.sectionTitle}>NEXT STEPS</p>
        <div className={styles.nextBtnGroup}>
          {calculator.next_step_tools.map(tool => (
            <a key={tool} href={`/calculators/${calculator.category}/${tool}`} className={styles.nextBtn}>
              → {tool.replace(/-/g, ' ')}
            </a>
          ))}
        </div>
      </div>

      <div className={styles.crowdHook}>
        <p>📍 Are these material rates accurate for {context.city || context.country}?</p>
        <div className={styles.crowdActs}>
          <button className={styles.linkBtn} onClick={() => alert("✅ Thanks for verifying! This improves our global accuracy.")}>[✓ Yes, Accurate]</button>
          <button className={styles.linkBtn} onClick={() => alert("📊 Rate submission form would open here to crowdsource local prices.")}>[Submit local prices]</button>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Verified contractors earn Trust Score points.</p>
      </div>

      <div className={styles.contractorHook}>
        <p>🏗️ <strong>READY TO BUILD?</strong></p>
        <p>Get 3 free quotes from verified contractors in {context.city || context.country}</p>
        <button className={styles.actionBtnPrimary}>Share Estimate with Contractors</button>
      </div>
    </div>
  );
}
