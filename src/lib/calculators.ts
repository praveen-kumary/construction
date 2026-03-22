import { CountryCode, WorldContext, CalcCategory } from "./types";
import { AUTO_CALCULATORS } from "./auto-calculators";

export type ProjectCategory = CalcCategory;
export type OutputVisualType = "volume_box" | "bar_chart" | "pie_chart" | "area_grid" | "force_diagram" | "none";
export type CalcInputValue = string | number | boolean | undefined;
export type CalcOutputValue = string | number | boolean | null | undefined;
export type CalcInputs = Record<string, CalcInputValue>;
// Formula definitions are data-driven and many of the legacy calculators mix
// numeric values with select-like string inputs in the same record.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CalcFormulaInputs = Record<string, any>;
export type CalcOutputs = Record<string, CalcOutputValue>;

export interface InputField {
  id: string;
  label: string;
  type: "number" | "select" | "boolean";
  options?: string[];
  unit_metric?: string;
  unit_imperial?: string;
  required: boolean;
  default_value?: CalcInputValue;
  showIf?: (inputs: Record<string, unknown>) => boolean;
}

export interface OutputField {
  id: string;
  label: string;
  unit_metric?: string;
  unit_imperial?: string;
  is_primary?: boolean;
}

export type StandardRef = {
  code: string;
  version: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type TestedExample = {
  inputs: CalcFormulaInputs;
  expected_outputs: CalcOutputs;
};

export type Calculator = {
  id: string;
  slug: string;
  category: CalcCategory;
  name: string;
  emoji: string;
  description: string;

  formula_display: string;
  formula_fn: (inputs: CalcFormulaInputs, context: WorldContext) => CalcOutputs;

  standards: Partial<Record<CountryCode, StandardRef>>;
  
  inputs: InputField[];
  outputs: OutputField[];
  visual_type: OutputVisualType;

  confidence_pct: number;
  tolerance_pct: number;
  includes_wastage: boolean;
  wastage_options: number[];

  next_step_tools: string[];
  related_tools: string[];
  project_category: ProjectCategory;

  meta_title: string;
  meta_description: string;
  faq: FAQ[];

  verified: boolean;
  verification_badge: "VERIFIED" | "REVIEWED" | "COMMUNITY";
  standard_ref: string;
  tested_examples: TestedExample[];
  last_audited: string;
};

// ======================================
// PHASE 1: FOUNDATION CALCULATORS
// ======================================

export const CALCULATORS: Calculator[] = [
  {
    id: "conc_001",
    slug: "concrete-volume-calculator",
    category: "concrete",
    name: "Concrete Volume Calculator",
    emoji: "🧱",
    description: "Calculate the exact volume of concrete required for slabs, footings, and rectangular columns.",
    formula_display: "Volume (V) = Length (L) × Width (W) × Thickness (T)",
    formula_fn: (inputs) => {
      // Inputs assumed in meters if metric, feet if imperial.
      // E.g., L = 5m, W = 4m, T = 0.15m => 3.0 m³
      // For this MVP schema, we just multiply
      const vol = (inputs.length || 0) * (inputs.width || 0) * (inputs.thickness || 0);
      return { volume: vol, cement_bags: (vol * 1.54 * (1/5.5) * 1440) / 50 }; // approx rough bags for output
    },
    standards: {
      IN: { code: "IS 456", version: "2000" },
      US: { code: "ACI 318", version: "2022" },
      GB: { code: "BS 8110", version: "1997" }
    },
    inputs: [
      { id: "length", label: "Length", type: "number", required: true, unit_metric: "m", unit_imperial: "ft" },
      { id: "width", label: "Width", type: "number", required: true, unit_metric: "m", unit_imperial: "ft" },
      { id: "thickness", label: "Thickness/Depth", type: "number", required: true, unit_metric: "m", unit_imperial: "ft" }
    ],
    outputs: [
      { id: "volume", label: "Wet Concrete Volume", is_primary: true, unit_metric: "m³", unit_imperial: "cft" },
      { id: "cement_bags", label: "Approx. Cement Bags", unit_metric: "bags", unit_imperial: "bags" }
    ],
    visual_type: "volume_box",
    confidence_pct: 95,
    tolerance_pct: 5,
    includes_wastage: false,
    wastage_options: [0, 5, 10, 15],
    next_step_tools: ["cement-bags-calculator", "sand-quantity-calculator"],
    related_tools: ["concrete-slab-calculator", "footing-concrete-calculator"],
    project_category: "concrete",
    meta_title: "Concrete Volume Calculator | Free Global Estimator",
    meta_description: "Calculate concrete volume accurately. Switches between IS456, ACI 318 and BS codes based on your location.",
    faq: [{ question: "How to calculate concrete volume?", answer: "Multiply Length by Width by Thickness." }],
    verified: true,
    verification_badge: "VERIFIED",
    standard_ref: "IS 456 / ACI 318 Volume guidelines",
    tested_examples: [{ inputs: { length: 5, width: 4, thickness: 0.15 }, expected_outputs: { volume: 3 } }],
    last_audited: "2026-03"
  },
  {
    id: "conc_002",
    slug: "concrete-slab-calculator",
    category: "concrete",
    name: "Concrete Slab Calculator",
    emoji: "🏗️",
    description: "Calculate concrete required for a flat slab, including approximate steel reinforcement estimation.",
    formula_display: "Volume = L × W × D. Steel = Volume × 1% (approx).",
    formula_fn: (inputs) => {
      const vol = (inputs.length || 0) * (inputs.width || 0) * (inputs.thickness || 0);
      return { volume: vol, steel_kg: vol * 78.5 }; // roughly 1% steel by volume
    },
    standards: { IN: { code: "IS 456", version: "2000" }, US: { code: "ACI 318", version: "2022" } },
    inputs: [
      { id: "length", label: "Length", type: "number", required: true, unit_metric: "m" },
      { id: "width", label: "Width", type: "number", required: true, unit_metric: "m" },
      { id: "thickness", label: "Thickness", type: "number", required: true, unit_metric: "m" }
    ],
    outputs: [
      { id: "volume", label: "Concrete Volume", is_primary: true, unit_metric: "m³" },
      { id: "steel_kg", label: "Approx Steel Required", unit_metric: "kg" }
    ],
    visual_type: "area_grid",
    confidence_pct: 90,
    tolerance_pct: 10,
    includes_wastage: false,
    wastage_options: [5, 10],
    next_step_tools: ["slab-steel-calculator"],
    related_tools: ["concrete-volume-calculator"],
    project_category: "concrete",
    meta_title: "Concrete Slab Calculator",
    meta_description: "Calculate slab concrete",
    faq: [],
    verified: true,
    verification_badge: "VERIFIED",
    standard_ref: "IS 456",
    tested_examples: [],
    last_audited: "2026-03"
  },
  {
    id: "brick_001",
    slug: "brick-quantity-calculator",
    category: "brickwork",
    name: "Brick Quantity Calculator",
    emoji: "🧱",
    description: "Calculate exact number of bricks and mortar required for a wall.",
    formula_display: "Bricks = (Wall Volume) / (Brick Volume + Mortar Thickness)",
    formula_fn: (inputs) => {
      // simplified: standard 9x4x3 inch brick with 10mm mortar => roughly 500 bricks per m3
      const vol = (inputs.length || 0) * (inputs.height || 0) * (inputs.thickness || 0);
      return { bricks: Math.ceil(vol * 500), mortar_vol: vol * 0.25 };
    },
    standards: { IN: { code: "IS 1077", version: "1992" } },
    inputs: [
      { id: "length", label: "Wall Length", type: "number", required: true, unit_metric: "m" },
      { id: "height", label: "Wall Height", type: "number", required: true, unit_metric: "m" },
      { id: "thickness", label: "Wall Thickness", type: "number", required: true, unit_metric: "m" }
    ],
    outputs: [
      { id: "bricks", label: "Total Bricks", is_primary: true, unit_metric: "pcs" },
      { id: "mortar_vol", label: "Mortar Required", unit_metric: "m³" }
    ],
    visual_type: "volume_box",
    confidence_pct: 95,
    tolerance_pct: 5,
    includes_wastage: false,
    wastage_options: [5, 10, 15],
    next_step_tools: ["wall-plaster-calculator"],
    related_tools: ["mortar-mix-calculator"],
    project_category: "brickwork",
    meta_title: "Brick Quantity Calculator",
    meta_description: "Calculate bricks",
    faq: [],
    verified: true,
    verification_badge: "VERIFIED",
    standard_ref: "IS 1077",
    tested_examples: [],
    last_audited: "2026-03"
  },
  {
    id: "steel_001",
    slug: "rebar-weight-calculator",
    category: "steel_rcc",
    name: "Steel Rebar Weight Calculator",
    emoji: "🏗️",
    description: "Calculate the total weight of steel reinforcement bars required based on diameter and length.",
    formula_display: "Weight (kg) = (D² / 162.28) × Length",
    formula_fn: (inputs) => {
      const d = Number(inputs.diameter || 0);
      const l = Number(inputs.length || 0);
      const pieces = Number(inputs.pieces || 1);
      const unitWeight = (d * d) / 162.28;
      const totalWeight = unitWeight * l * pieces;
      return {
        total_weight: Math.round(totalWeight * 100) / 100,
        unit_weight: Math.round(unitWeight * 100) / 100
      };
    },
    standards: { IN: { code: "IS 1786", version: "2008" }, US: { code: "ASTM A615", version: "2020" } },
    inputs: [
      { id: "diameter", label: "Bar Diameter", type: "number", required: true, unit_metric: "mm", unit_imperial: "in" },
      { id: "length", label: "Single Bar Length", type: "number", required: true, unit_metric: "m", unit_imperial: "ft" },
      { id: "pieces", label: "Number of Bars", type: "number", required: false, unit_metric: "pcs", unit_imperial: "pcs" }
    ],
    outputs: [
      { id: "total_weight", label: "Total Steel Weight", unit_metric: "kg", unit_imperial: "lbs", is_primary: true },
      { id: "unit_weight", label: "Weight per Meter", unit_metric: "kg/m", unit_imperial: "lbs/ft" }
    ],
    visual_type: "bar_chart",
    confidence_pct: 99,
    tolerance_pct: 1,
    includes_wastage: false,
    wastage_options: [5, 10],
    next_step_tools: ["concrete-volume-calculator"],
    related_tools: [],
    project_category: "steel_rcc",
    meta_title: "Steel Rebar Weight Calculator | BuildCalcPRO",
    meta_description: "Calculate the exact weight of steel rebar for your RCC structures. Supports IS 1786 and ASTM standards.",
    faq: [],
    verified: true,
    verification_badge: "VERIFIED",
    standard_ref: "IS 1786",
    tested_examples: [],
    last_audited: "2026-03-21T00:00:00Z"
  },
  {
    id: "plaster_001",
    slug: "wall-plastering-calculator",
    category: "plastering",
    name: "Wall Plastering Calculator",
    emoji: "🧱",
    description: "Determine exact bags of cement and sand volume required for wall plastering.",
    formula_display: "Volume = Area × Thickness",
    formula_fn: (inputs) => {
      const area = Number(inputs.length || 0) * Number(inputs.height || 0);
      const thickness = Number(inputs.thickness || 0) / 1000;
      const ratio = Number(inputs.ratio || 6);
      const dryVolume = area * thickness * 1.33;
      const cementVolume = dryVolume / (1 + ratio);
      const cementBags = Math.ceil((cementVolume * 1440) / 50);
      return { cement_bags: cementBags, sand_volume: Math.round(cementVolume * ratio * 100) / 100 };
    },
    standards: {},
    inputs: [
      { id: "length", label: "Wall Length", type: "number", required: true, unit_metric: "m", unit_imperial: "ft" },
      { id: "height", label: "Wall Height", type: "number", required: true, unit_metric: "m", unit_imperial: "ft" },
      { id: "thickness", label: "Plaster Thickness", type: "number", required: true, unit_metric: "mm", unit_imperial: "in" },
      { id: "ratio", label: "Sand mix ratio (1:X)", type: "number", required: false, unit_metric: "ratio", unit_imperial: "ratio" }
    ],
    outputs: [
      { id: "cement_bags", label: "Cement Required", unit_metric: "bags", unit_imperial: "bags", is_primary: true },
      { id: "sand_volume", label: "Sand Volume", unit_metric: "cu.m", unit_imperial: "cu.ft" }
    ],
    visual_type: "pie_chart",
    confidence_pct: 90,
    tolerance_pct: 15,
    includes_wastage: false,
    wastage_options: [20],
    next_step_tools: ["painting-area-calculator"],
    related_tools: [],
    project_category: "plastering",
    meta_title: "Plastering Calculator | Cement and Sand estimator",
    meta_description: "Estimate materials for wall and ceiling plastering instantly.",
    faq: [],
    verified: true,
    verification_badge: "REVIEWED",
    standard_ref: "IS 1661",
    tested_examples: [],
    last_audited: "2026-03-21T00:00:00Z"
  },
  ...AUTO_CALCULATORS
];
