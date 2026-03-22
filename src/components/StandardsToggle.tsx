/* StandardsToggle.tsx
   Segmented standard selector for the current market.
   Dependencies: GlobalConfigProvider, global-config.ts. */

'use client';

import React from "react";
import { useGlobalConfig } from "@/hooks/useGlobalConfig";
import { getStandardsForMarket, STANDARDS, type StandardCode } from "@/lib/global-config";

export default function StandardsToggle() {
  const { market, standard, setStandard } = useGlobalConfig();
  const available = getStandardsForMarket(market);

  if (available.length <= 1) {
    return null;
  }

  return (
    <div
      style={{
        display: "inline-flex",
        background: "var(--bg-input)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--r-sm)",
        padding: "3px",
        gap: "2px",
        flexWrap: "wrap",
      }}
    >
      {available.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setStandard(code as StandardCode)}
          title={STANDARDS[code].concreteDesign}
          style={{
            height: "26px",
            padding: "0 var(--sp-3)",
            borderRadius: "4px",
            background: standard === code ? "var(--bg-card)" : "transparent",
            border: standard === code ? "0.5px solid var(--border)" : "0.5px solid transparent",
            color: standard === code ? "var(--text-1)" : "var(--text-2)",
            fontSize: "var(--t-12)",
            fontWeight: "var(--weight-medium)",
          }}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
