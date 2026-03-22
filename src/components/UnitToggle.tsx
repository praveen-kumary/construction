/* UnitToggle.tsx
   Segmented metric and imperial unit control.
   Dependencies: GlobalConfigProvider, calculator.module.css. */

'use client';

import React from "react";
import { useGlobalConfig } from "@/hooks/useGlobalConfig";

type UnitToggleProps = {
  value?: "metric" | "imperial";
  onChange?: (value: "metric" | "imperial") => void;
};

export default function UnitToggle({ value, onChange }: UnitToggleProps) {
  const { unitSystem, setUnitSystem } = useGlobalConfig();
  const current = value ?? unitSystem;

  const handleChange = (nextValue: "metric" | "imperial") => {
    if (onChange) {
      onChange(nextValue);
      return;
    }
    setUnitSystem(nextValue);
  };

  return (
    <div
      style={{
        display: "inline-flex",
        background: "var(--bg-input)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--r-sm)",
        padding: "3px",
        gap: "2px",
      }}
    >
      {[
        { id: "metric", label: "Metric (m, kg)" },
        { id: "imperial", label: "Imperial (ft, lb)" },
      ].map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => handleChange(option.id as "metric" | "imperial")}
          style={{
            height: "26px",
            padding: "0 var(--sp-3)",
            borderRadius: "4px",
            background: current === option.id ? "var(--bg-card)" : "transparent",
            border: current === option.id ? "0.5px solid var(--border)" : "0.5px solid transparent",
            color: current === option.id ? "var(--text-1)" : "var(--text-2)",
            fontSize: "var(--t-12)",
            fontWeight: "var(--weight-medium)",
            minHeight: "26px",
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
