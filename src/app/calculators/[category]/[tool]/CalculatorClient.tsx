'use client';

/* CalculatorClient.tsx
   Client workspace for calculator inputs, controls, and live results.
   Dependencies: auto-calculators, GlobalConfigProvider, UnitToggle, StandardsToggle, ResultsPanel. */

import React, { useState } from "react";
import Link from "next/link";
import CalculatorDiagram from "@/components/CalculatorDiagram";
import ResultsPanel from "@/components/ResultsPanel";
import StandardsToggle from "@/components/StandardsToggle";
import UnitToggle from "@/components/UnitToggle";
import { ChevronRight } from "@/components/icons";
import { AUTO_CALCULATORS } from "@/lib/auto-calculators";
import { convertInputsToMetric, convertOutputsToImperial } from "@/lib/standard-adapters";
import type { CalcFormulaInputs, CalcInputs, CalcOutputs } from "@/lib/calculators";
import { useGlobalConfig } from "@/hooks/useGlobalConfig";
import s from "@/styles/calculator.module.css";

type CalculatorClientProps = {
  slug: string;
  categoryName: string;
  initialPrefill?: CalcInputs;
  children: React.ReactNode;
};

export default function CalculatorClient({ slug, categoryName, initialPrefill = {}, children }: CalculatorClientProps) {
  const calculator = AUTO_CALCULATORS.find((item) => item.slug === slug);
  const { unitSystem, market } = useGlobalConfig();
  const [inputs, setInputs] = useState<CalcInputs>(initialPrefill);
  const [outputs, setOutputs] = useState<CalcOutputs | null>(null);

  if (!calculator) {
    return null;
  }

  const updateUrlState = (nextInputs: CalcInputs) => {
    if (typeof window === "undefined") {
      return;
    }

    const url = new URL(window.location.href);

    if (Object.keys(nextInputs).length > 0) {
      url.searchParams.set("prefill", JSON.stringify(nextInputs));
    } else {
      url.searchParams.delete("prefill");
    }

    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const handleInputChange = (id: string, rawValue: string) => {
    const numericValue = rawValue === "" ? undefined : Number(rawValue);
    const nextInputs: CalcInputs = {
      ...inputs,
      [id]: Number.isNaN(numericValue) ? rawValue : numericValue,
    };
    setInputs(nextInputs);
    updateUrlState(nextInputs);
  };

  const handleCalculate = () => {
    const metricInputs = unitSystem === "imperial" ? convertInputsToMetric(inputs, calculator.inputs) : inputs;
    const formulaInputs = Object.fromEntries(
      Object.entries(metricInputs).filter((entry): entry is [string, number] => typeof entry[1] === "number")
    ) as CalcFormulaInputs;

    const rawOutputs = calculator.formula_fn(formulaInputs, {
      country: market,
      currency: market,
      unit_system: unitSystem,
      language: "en",
      region: "global",
    });

    setOutputs(unitSystem === "imperial" ? convertOutputsToImperial(rawOutputs, calculator.outputs) : rawOutputs);
  };

  return (
    <div className={s.page}>
      <nav className={s.breadcrumb}>
        <Link href="/">Home</Link>
        <span className={s.breadcrumbSep}>
          <ChevronRight size={11} strokeWidth={1.5} aria-hidden={true} />
        </span>
        <span>{categoryName}</span>
        <span className={s.breadcrumbSep}>
          <ChevronRight size={11} strokeWidth={1.5} aria-hidden={true} />
        </span>
        <span>{calculator.name}</span>
      </nav>

      <header className={s.pageHeader}>
        <h1 className={s.pageTitle}>{calculator.name}</h1>
        <p className={s.pageSubtitle}>{calculator.description || calculator.desc}</p>
        <div className={s.metaRow}>
          <span>{calculator.standard_ref || calculator.stdRef || "General standard"}</span>
          <span>Confidence {calculator.confidence_pct}%</span>
          <span>Updated {calculator.last_audited}</span>
        </div>
      </header>

      <CalculatorDiagram calculator={calculator} inputs={inputs} outputs={outputs} unitSystem={unitSystem} />

      <div className={s.controlBar}>
        <UnitToggle />
        <StandardsToggle />
      </div>

      <div className={s.workspace}>
        <section className={s.inputPanel}>
          <div className={s.panelHeader}>Inputs</div>
          <div className={s.panelBody}>
            {calculator.inputs.map((field) => {
              const inputValue = inputs[field.id];
              const displayValue = typeof inputValue === "number" || typeof inputValue === "string" ? inputValue : "";
              const unitLabel = unitSystem === "metric" ? field.unit_metric : field.unit_imperial;

              return (
                <div key={field.id} className={s.fieldGroup}>
                  <div className={s.fieldLabelRow}>
                    <label className={s.fieldLabel} htmlFor={field.id}>
                      {field.label}
                    </label>
                    <span className={s.fieldHint}>{field.required ? "Required" : "Optional"}</span>
                  </div>
                  <div className={s.inputGroup}>
                    <input
                      id={field.id}
                      type="number"
                      className={s.inputField}
                      value={displayValue}
                      onChange={(event) => handleInputChange(field.id, event.target.value)}
                      placeholder="0"
                      step="any"
                    />
                    {unitLabel ? <div className={s.inputUnit}>{unitLabel}</div> : null}
                  </div>
                </div>
              );
            })}

            <button type="button" className={s.calculateButton} onClick={handleCalculate}>
              Calculate
            </button>
          </div>
        </section>

        <ResultsPanel outputs={outputs} fields={calculator.outputs} unitSystem={unitSystem} />
      </div>

      {children}
    </div>
  );
}
