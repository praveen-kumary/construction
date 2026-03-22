'use client';

import React, { useState } from 'react';
import { useWorld } from './WorldProvider';
import styles from '../app/page.module.css';

type DecomposeResult = {
  calculator_slug: string;
  reasoning: string;
  inputs: Record<string, string | number | boolean>;
};

export default function AiDecomposer() {
  const context = useWorld();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<DecomposeResult[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDecompose = async () => {
    if (!prompt) return;
    setLoading(true);
    setErrorMessage(null);
    
    try {
      const res = await fetch('/api/decompose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context })
      });
      
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(typeof data?.error === 'string' ? data.error : 'AI decomposition is temporarily unavailable.');
        setResults(null);
        return;
      }
      if (Array.isArray(data)) {
        setResults(data as DecomposeResult[]);
      } else {
        setErrorMessage("AI parsing failed. Please try again.");
      }
    } catch (error) {
      console.error("AI decomposer request failed:", error);
      setErrorMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.aiBox}>
        <input 
          type="text" 
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="e.g. 3BHK house, 1800 sqft, Bangalore, ground floor only..." 
          className={styles.aiInput} 
          onKeyDown={e => e.key === 'Enter' && handleDecompose()}
        />
        <button className={styles.aiBtn} onClick={handleDecompose} disabled={loading}>
          {loading ? "Analyzing..." : "Decompose Project →"}
        </button>
      </div>

      {errorMessage && (
        <p style={{ marginTop: '0.75rem', color: 'var(--accent-red)' }}>{errorMessage}</p>
      )}

      {results && (
        <div style={{ marginTop: '2rem', textAlign: 'left', background: 'var(--bg-highlight)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--accent-color)' }}>
          <h3 style={{ marginTop: 0, color: 'var(--text-primary)' }}>🧊 Project Scaffold Generated</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Based on your description, we recommend computing these exact metrics in this sequence:</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            {results.map((r, i) => (
              <div key={i} style={{ padding: '1rem', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                <strong style={{ display: 'block', marginBottom: '0.25rem' }}>{i + 1}. {r.calculator_slug.replace(/-/g, ' ')}</strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{r.reasoning}</span>
                <div style={{ marginTop: '0.5rem' }}>
                  {/* Real implementation would serialize inputs into the URL string to pre-fill the form */}
                  <a href={`/calculators/category_placeholder/${r.calculator_slug}?prefill=${encodeURIComponent(JSON.stringify(r.inputs))}`} style={{ fontWeight: 600 }}>
                    Run Calculator →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Provide feedback for the AI: <button style={{background:'none',border:'none',color:'var(--accent-color)',cursor:'pointer'}}>👍 Accurate</button> | <button style={{background:'none',border:'none',color:'var(--accent-color)',cursor:'pointer'}}>👎 Inaccurate</button>
          </div>
        </div>
      )}
    </>
  );
}
