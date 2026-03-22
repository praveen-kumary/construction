/* ResultsPanel.tsx
   Sticky calculator result surface with grouped values and action buttons.
   Dependencies: calculator.module.css, icons/index.ts. */

'use client';

import React from "react";
import { Copy, Share2, ThumbsDown, ThumbsUp } from "@/components/icons";
import type { CalcOutputs, OutputField } from "@/lib/calculators";
import s from "@/styles/calculator.module.css";

type ResultsPanelProps = {
  outputs: CalcOutputs | null;
  fields: OutputField[];
  unitSystem: "metric" | "imperial";
};

export default function ResultsPanel({ outputs, fields, unitSystem }: ResultsPanelProps) {
  const primaryField = fields.find((field) => field.is_primary) ?? fields[0];
  const secondaryFields = fields.filter((field) => field.id !== primaryField?.id);

  if (!outputs) {
    return (
      <aside className={s.resultsPanel}>
        <div className={s.resultsHeader}>
          <span className={s.resultsHeaderLabel}>Results</span>
        </div>
        <div className={s.emptyState}>
          <div style={{ opacity: 0.2 }}>
            <Copy size={24} strokeWidth={1.5} aria-hidden={true} />
          </div>
          <p>Enter values above and calculate.</p>
        </div>
      </aside>
    );
  }

  const renderValue = (field: OutputField) => {
    const rawValue = outputs[field.id];
    const displayValue =
      typeof rawValue === "number"
        ? rawValue.toLocaleString(undefined, { maximumFractionDigits: 2 })
        : String(rawValue ?? "");
    const unit = unitSystem === "metric" ? field.unit_metric : field.unit_imperial;

    return (
      <div className={s.resultItemValue}>
        <span className={s.resultNumber}>{displayValue}</span>
        {unit ? <span className={s.resultValueUnit}>{unit}</span> : null}
      </div>
    );
  };

  return (
    <aside className={s.resultsPanel}>
      <div className={s.resultsHeader}>
        <span className={s.resultsHeaderLabel}>Results</span>
        <div className={s.resultsActions}>
          <button className={s.resultAction} type="button">
            <Copy size={14} strokeWidth={1.5} aria-hidden={true} />
            Copy
          </button>
          <button className={s.resultAction} type="button">
            <Share2 size={14} strokeWidth={1.5} aria-hidden={true} />
            Share
          </button>
        </div>
      </div>

      {primaryField ? (
        <div className={s.primaryResult}>
          <div className={s.primaryResultLabel}>{primaryField.label}</div>
          <div className={s.primaryResultValueRow}>
            <span className={s.primaryResultValue}>
              {typeof outputs[primaryField.id] === "number"
                ? Number(outputs[primaryField.id]).toLocaleString(undefined, { maximumFractionDigits: 2 })
                : String(outputs[primaryField.id] ?? "")}
            </span>
            {(unitSystem === "metric" ? primaryField.unit_metric : primaryField.unit_imperial) ? (
              <span className={s.primaryResultUnit}>
                {unitSystem === "metric" ? primaryField.unit_metric : primaryField.unit_imperial}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className={s.resultGroupHeader}>
        <span className={s.resultGroupLabel}>Breakdown</span>
      </div>

      {secondaryFields.map((field) => (
        <div key={field.id} className={s.resultItem}>
          <div className={s.resultItemLabel}>{field.label}</div>
          {renderValue(field)}
        </div>
      ))}

      <div className={s.feedbackRow}>
        <span className={s.feedbackText}>Accurate?</span>
        <button className={s.thumbButton} type="button" aria-label="Helpful">
          <ThumbsUp size={13} strokeWidth={1.5} aria-hidden={true} />
        </button>
        <button className={s.thumbButton} type="button" aria-label="Not helpful">
          <ThumbsDown size={13} strokeWidth={1.5} aria-hidden={true} />
        </button>
      </div>
    </aside>
  );
}
