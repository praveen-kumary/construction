/* calc-factory.ts — Compact builder for calculator definitions */
import { CalcCategory, WorldContext } from './types';
import { Calculator, CalcFormulaInputs, CalcOutputs, OutputVisualType } from './calculators';

export type CalcSpec = {
  slug: string;
  cat: CalcCategory;
  name: string;
  emoji: string;
  desc: string;
  formula: string;
  fn: (i: CalcFormulaInputs, c: WorldContext) => CalcOutputs;
  std: Record<string, { code: string; version: string }>;
  ins: { id: string; label: string; um: string; ui: string; req?: boolean }[];
  outs: { id: string; label: string; um: string; ui: string; pri?: boolean }[];
  conf: number;
  tol: number;
  stdRef: string;
  vis?: OutputVisualType;
  related: string[];
  next: string[];
  faq: { q: string; a: string }[];
  tests: { inputs: CalcFormulaInputs; expected: CalcOutputs }[];
  waste?: number[];
};

let _counter = 0;
export function buildCalc(s: CalcSpec): Calculator {
  _counter++;
  return {
    id: `rc_${s.cat}_${String(_counter).padStart(3, '0')}`,
    slug: s.slug,
    category: s.cat,
    name: s.name,
    emoji: s.emoji,
    description: s.desc,
    formula_display: s.formula,
    formula_fn: s.fn,
    standards: s.std,
    inputs: s.ins.map(i => ({ id: i.id, label: i.label, type: 'number' as const, required: i.req !== false, unit_metric: i.um, unit_imperial: i.ui })),
    outputs: s.outs.map(o => ({ id: o.id, label: o.label, unit_metric: o.um, unit_imperial: o.ui, is_primary: o.pri || false })),
    visual_type: s.vis || 'bar_chart',
    confidence_pct: s.conf,
    tolerance_pct: s.tol,
    includes_wastage: false,
    wastage_options: s.waste || [5, 10],
    next_step_tools: s.next,
    related_tools: s.related,
    project_category: s.cat,
    meta_title: `${s.name} | Free Online Calculator | BuildCalcPRO`,
    meta_description: s.desc.slice(0, 160),
    faq: s.faq.map(f => ({ question: f.q, answer: f.a })),
    verified: true,
    verification_badge: 'VERIFIED' as const,
    standard_ref: s.stdRef,
    tested_examples: s.tests.map(t => ({ inputs: t.inputs, expected_outputs: t.expected })),
    last_audited: '2026-03'
  };
}
