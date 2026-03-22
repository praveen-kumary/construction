/* CalculatorDiagram.tsx
   Lightweight SVG diagram renderer for calculator pages with per-tool visual heuristics and safe fallbacks.
   Dependencies: calculator.module.css, calculator type definitions. */

"use client";

import React from "react";
import type { CalcInputs, CalcOutputs, Calculator, InputField, OutputField, OutputVisualType } from "@/lib/calculators";
import s from "@/styles/calculator.module.css";

type CalculatorDiagramProps = {
  calculator: Pick<Calculator, "name" | "slug" | "category" | "formula_display" | "visual_type" | "inputs" | "outputs">;
  inputs: CalcInputs;
  outputs: CalcOutputs | null;
  unitSystem: "metric" | "imperial";
};

type DiagramMetric = {
  id: string;
  label: string;
  value: number;
  unit: string;
};

type DiagramMode =
  | OutputVisualType
  | "roof_plan"
  | "pipe_run"
  | "circuit_grid"
  | "airflow"
  | "blueprint";

const SVG_WIDTH = 960;
const SVG_HEIGHT = 320;
const GRID_STEP = 40;
const FALLBACK_SERIES = [14, 20, 11, 17];
const SVG_COLORS = {
  accent: "var(--accent)",
  accent10: "var(--accent-10)",
  accent20: "var(--accent-20)",
  bgCard: "var(--bg-card)",
  bgInput: "var(--bg-input)",
  bgHover: "var(--bg-hover)",
  bgActive: "var(--bg-active)",
  border: "var(--border)",
  text1: "var(--text-1)",
  text2: "var(--text-2)",
  text3: "var(--text-3)",
};

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function formatNumber(value: number) {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: value >= 100 ? 0 : 0,
    maximumFractionDigits: value >= 100 ? 0 : 2,
  });
}

function getUnitForField(field: InputField | OutputField, unitSystem: "metric" | "imperial") {
  return unitSystem === "metric" ? field.unit_metric ?? "" : field.unit_imperial ?? field.unit_metric ?? "";
}

function getMetricsFromFields(
  fields: Array<InputField | OutputField>,
  values: CalcInputs | CalcOutputs | null,
  unitSystem: "metric" | "imperial"
) {
  if (!values) {
    return [];
  }

  return fields
    .map((field) => {
      const rawValue = values[field.id];
      if (!isFiniteNumber(rawValue)) {
        return null;
      }

      return {
        id: field.id,
        label: field.label,
        value: rawValue,
        unit: getUnitForField(field, unitSystem),
      } satisfies DiagramMetric;
    })
    .filter((metric): metric is DiagramMetric => metric !== null);
}

function getMetricByKeywords(metrics: DiagramMetric[], keywords: string[]) {
  const loweredKeywords = keywords.map((keyword) => keyword.toLowerCase());

  return metrics.find((metric) => {
    const haystack = `${metric.id} ${metric.label}`.toLowerCase();
    return loweredKeywords.some((keyword) => haystack.includes(keyword));
  });
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeDonutArc(
  centerX: number,
  centerY: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number
) {
  const startOuter = polarToCartesian(centerX, centerY, outerRadius, endAngle);
  const endOuter = polarToCartesian(centerX, centerY, outerRadius, startAngle);
  const startInner = polarToCartesian(centerX, centerY, innerRadius, startAngle);
  const endInner = polarToCartesian(centerX, centerY, innerRadius, endAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${endOuter.x} ${endOuter.y}`,
    `L ${startInner.x} ${startInner.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${endInner.x} ${endInner.y}`,
    "Z",
  ].join(" ");
}

function renderGrid() {
  const lines: React.ReactNode[] = [];

  for (let x = GRID_STEP; x < SVG_WIDTH; x += GRID_STEP) {
    lines.push(
      <line
        key={`grid-x-${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={SVG_HEIGHT}
        style={{ stroke: SVG_COLORS.border }}
        strokeWidth="1"
        opacity="0.45"
      />
    );
  }

  for (let y = GRID_STEP; y < SVG_HEIGHT; y += GRID_STEP) {
    lines.push(
      <line
        key={`grid-y-${y}`}
        x1={0}
        y1={y}
        x2={SVG_WIDTH}
        y2={y}
        style={{ stroke: SVG_COLORS.border }}
        strokeWidth="1"
        opacity="0.45"
      />
    );
  }

  return <g aria-hidden="true">{lines}</g>;
}

function renderDimensionLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  label?: DiagramMetric,
  anchor: "middle" | "start" | "end" = "middle"
) {
  if (!label) {
    return null;
  }

  const textX = (x1 + x2) / 2;
  const textY = (y1 + y2) / 2 - (Math.abs(y2 - y1) > Math.abs(x2 - x1) ? 8 : 10);
  const value = `${formatNumber(label.value)} ${label.unit}`.trim();

  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: SVG_COLORS.accent }} strokeWidth="2" />
      <line x1={x1} y1={y1 - 5} x2={x1} y2={y1 + 5} style={{ stroke: SVG_COLORS.accent }} strokeWidth="2" />
      <line x1={x2} y1={y2 - 5} x2={x2} y2={y2 + 5} style={{ stroke: SVG_COLORS.accent }} strokeWidth="2" />
      <text
        x={textX}
        y={textY}
        textAnchor={anchor}
        style={{ fill: SVG_COLORS.text2 }}
        fontSize="12"
        fontFamily="var(--mono)"
      >
        {value}
      </text>
    </g>
  );
}

function renderMetricCards(metrics: DiagramMetric[], title: string) {
  const items = metrics.slice(0, 4);

  if (items.length === 0) {
    return (
      <g transform="translate(666 72)">
        <rect x="0" y="0" width="230" height="156" rx="14" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
        <text x="18" y="28" style={{ fill: SVG_COLORS.text1 }} fontSize="12" fontWeight="600">
          {title}
        </text>
        <text x="18" y="72" style={{ fill: SVG_COLORS.text3 }} fontSize="13">
          Add values to refine the live preview.
        </text>
      </g>
    );
  }

  return (
    <g transform="translate(666 44)">
      <rect x="0" y="0" width="230" height="232" rx="14" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
      <text x="18" y="28" style={{ fill: SVG_COLORS.text1 }} fontSize="12" fontWeight="600">
        {title}
      </text>
      {items.map((metric, index) => (
        <g key={metric.id} transform={`translate(18 ${48 + index * 46})`}>
          <text x="0" y="0" style={{ fill: SVG_COLORS.text3 }} fontSize="11">
            {metric.label}
          </text>
          <text x="0" y="22" style={{ fill: SVG_COLORS.text1 }} fontSize="18" fontFamily="var(--mono)" fontWeight="600">
            {formatNumber(metric.value)}
          </text>
          {metric.unit ? (
            <text x="140" y="22" style={{ fill: SVG_COLORS.text3 }} fontSize="11" fontFamily="var(--mono)">
              {metric.unit}
            </text>
          ) : null}
        </g>
      ))}
    </g>
  );
}

function renderVolumeBox(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const length = getMetricByKeywords(inputMetrics, ["length", "span", "run"]);
  const width = getMetricByKeywords(inputMetrics, ["width", "breadth"]);
  const depth = getMetricByKeywords(inputMetrics, ["height", "depth", "thickness"]);

  return (
    <>
      <polygon points="240,110 370,56 610,56 478,110" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
      <polygon points="240,110 478,110 478,238 240,238" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
      <polygon points="478,110 610,56 610,184 478,238" style={{ fill: SVG_COLORS.bgActive, stroke: SVG_COLORS.border }} />
      <line x1="240" y1="146" x2="478" y2="146" style={{ stroke: SVG_COLORS.border }} />
      <line x1="478" y1="146" x2="610" y2="92" style={{ stroke: SVG_COLORS.border }} />
      <line x1="240" y1="192" x2="478" y2="192" style={{ stroke: SVG_COLORS.border }} />
      <line x1="478" y1="192" x2="610" y2="138" style={{ stroke: SVG_COLORS.border }} />
      {renderDimensionLine(240, 264, 478, 264, length)}
      {renderDimensionLine(214, 110, 214, 238, depth)}
      {renderDimensionLine(494, 246, 620, 192, width, "middle")}
      {renderMetricCards(outputMetrics.length ? outputMetrics : inputMetrics, "Live quantities")}
    </>
  );
}

function renderAreaGrid(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const length = getMetricByKeywords(inputMetrics, ["length", "span", "run"]);
  const width = getMetricByKeywords(inputMetrics, ["width", "breadth", "height"]);

  const gridLines = Array.from({ length: 8 }, (_, index) => 200 + index * 50);
  const gridRows = Array.from({ length: 4 }, (_, index) => 90 + index * 50);

  return (
    <>
      <rect x="180" y="72" width="400" height="200" rx="14" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
      {gridLines.map((x) => (
        <line key={`v-${x}`} x1={x} y1={72} x2={x} y2={272} style={{ stroke: SVG_COLORS.border }} />
      ))}
      {gridRows.map((y) => (
        <line key={`h-${y}`} x1={180} y1={y} x2={580} y2={y} style={{ stroke: SVG_COLORS.border }} />
      ))}
      <rect x="244" y="120" width="122" height="100" rx="8" style={{ fill: SVG_COLORS.accent20, stroke: SVG_COLORS.accent }} />
      <rect x="394" y="120" width="122" height="100" rx="8" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
      {renderDimensionLine(180, 292, 580, 292, length)}
      {renderDimensionLine(156, 72, 156, 272, width)}
      {renderMetricCards(outputMetrics.length ? outputMetrics : inputMetrics, "Surface summary")}
    </>
  );
}

function renderBarChart(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const seriesSource = (outputMetrics.length ? outputMetrics : inputMetrics).slice(0, 4);
  const chartSeries =
    seriesSource.length > 0
      ? seriesSource
      : FALLBACK_SERIES.map((value, index) => ({
          id: `fallback-${index}`,
          label: `Metric ${index + 1}`,
          value,
          unit: "",
        }));

  const maxValue = Math.max(...chartSeries.map((metric) => Math.max(metric.value, 1)));

  return (
    <>
      <line x1="126" y1="260" x2="610" y2="260" style={{ stroke: SVG_COLORS.border }} strokeWidth="2" />
      <line x1="126" y1="58" x2="126" y2="260" style={{ stroke: SVG_COLORS.border }} strokeWidth="2" />
      {chartSeries.map((metric, index) => {
        const height = clamp((metric.value / maxValue) * 150, 28, 150);
        const x = 166 + index * 102;
        const y = 260 - height;
        const isPrimary = index === 0;

        return (
          <g key={metric.id}>
            <rect
              x={x}
              y={y}
              width="58"
              height={height}
              rx="8"
              style={{
                fill: isPrimary ? SVG_COLORS.accent20 : SVG_COLORS.bgHover,
                stroke: isPrimary ? SVG_COLORS.accent : SVG_COLORS.border,
              }}
            />
            <text x={x + 29} y={y - 12} textAnchor="middle" style={{ fill: SVG_COLORS.text1 }} fontSize="14" fontFamily="var(--mono)">
              {formatNumber(metric.value)}
            </text>
            <text x={x + 29} y="282" textAnchor="middle" style={{ fill: SVG_COLORS.text3 }} fontSize="11">
              {metric.label.length > 12 ? `${metric.label.slice(0, 12)}…` : metric.label}
            </text>
          </g>
        );
      })}
      {renderMetricCards(chartSeries, "Live metrics")}
    </>
  );
}

function renderPieChart(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const seriesSource = (outputMetrics.length ? outputMetrics : inputMetrics).slice(0, 4);
  const chartSeries =
    seriesSource.length > 1
      ? seriesSource
      : [
          { id: "base-1", label: "Primary", value: 1, unit: "" },
          { id: "base-2", label: "Secondary", value: 0.6, unit: "" },
          { id: "base-3", label: "Reserve", value: 0.4, unit: "" },
        ];

  const colors = ["var(--accent)", "var(--bg-active)", "var(--bg-hover)", "var(--bg-input)"];
  const total = chartSeries.reduce((sum, metric) => sum + Math.max(metric.value, 0.01), 0);
  let currentAngle = 0;

  return (
    <>
      <circle cx="314" cy="160" r="102" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
      {chartSeries.map((metric, index) => {
        const segmentAngle = (Math.max(metric.value, 0.01) / total) * 360;
        const path = describeDonutArc(314, 160, 94, 48, currentAngle, currentAngle + segmentAngle);
        currentAngle += segmentAngle;

        return <path key={metric.id} d={path} style={{ fill: colors[index % colors.length], stroke: SVG_COLORS.bgCard }} strokeWidth="3" />;
      })}
      <text x="314" y="154" textAnchor="middle" style={{ fill: SVG_COLORS.text1 }} fontSize="16" fontWeight="600">
        Mix
      </text>
      <text x="314" y="176" textAnchor="middle" style={{ fill: SVG_COLORS.text3 }} fontSize="12">
        Live ratio split
      </text>
      {renderMetricCards(chartSeries, "Composition")}
    </>
  );
}

function renderForceDiagram(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const span = getMetricByKeywords(inputMetrics, ["length", "span", "width"]);
  const load = getMetricByKeywords(inputMetrics, ["load", "force", "weight", "pressure"]);
  const depth = getMetricByKeywords(inputMetrics, ["height", "depth", "diameter", "thickness"]);

  return (
    <>
      <line x1="160" y1="180" x2="598" y2="180" style={{ stroke: SVG_COLORS.text1 }} strokeWidth="6" strokeLinecap="round" />
      <polygon points="188,220 150,220 169,190" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
      <polygon points="610,220 572,220 591,190" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
      {[242, 328, 414, 500].map((x) => (
        <g key={x}>
          <line x1={x} y1="74" x2={x} y2="148" style={{ stroke: SVG_COLORS.accent }} strokeWidth="2" />
          <polygon points={`${x - 8},148 ${x + 8},148 ${x},164`} style={{ fill: SVG_COLORS.accent }} />
        </g>
      ))}
      <path d="M 160 180 C 246 188, 512 188, 598 180" fill="none" style={{ stroke: SVG_COLORS.accent }} strokeWidth="3" opacity="0.9" />
      {renderDimensionLine(160, 248, 598, 248, span)}
      {renderDimensionLine(124, 110, 124, 180, depth)}
      {renderMetricCards(load ? [load, ...(outputMetrics.length ? outputMetrics : inputMetrics)] : outputMetrics.length ? outputMetrics : inputMetrics, "Load summary")}
    </>
  );
}

function renderRoofPlan(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const span = getMetricByKeywords(inputMetrics, ["length", "span", "run", "width"]);
  const pitch = getMetricByKeywords(inputMetrics, ["pitch", "slope", "rise"]);

  return (
    <>
      <polygon points="186,226 314,92 442,226" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
      <polygon points="314,92 446,226 566,110 438,110" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
      <line x1="314" y1="92" x2="314" y2="226" style={{ stroke: SVG_COLORS.accent }} strokeDasharray="6 6" />
      <line x1="186" y1="226" x2="566" y2="226" style={{ stroke: SVG_COLORS.text1 }} strokeWidth="2" />
      {renderDimensionLine(186, 254, 566, 254, span)}
      {pitch ? (
        <text x="474" y="100" style={{ fill: SVG_COLORS.text2 }} fontSize="12" fontFamily="var(--mono)">
          {`${pitch.label}: ${formatNumber(pitch.value)} ${pitch.unit}`.trim()}
        </text>
      ) : null}
      {renderMetricCards(outputMetrics.length ? outputMetrics : inputMetrics, "Roof summary")}
    </>
  );
}

function renderPipeRun(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const diameter = getMetricByKeywords(inputMetrics, ["diameter", "dia", "pipe"]);
  const length = getMetricByKeywords(inputMetrics, ["length", "run"]);
  const depth = getMetricByKeywords(inputMetrics, ["depth", "drop", "height"]);

  return (
    <>
      <path d="M 164 102 H 386 V 206 H 566" fill="none" style={{ stroke: SVG_COLORS.bgHover }} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 164 102 H 386 V 206 H 566" fill="none" style={{ stroke: SVG_COLORS.accent }} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {[164, 386, 566].map((x, index) => (
        <circle key={x} cx={x} cy={index === 1 ? 102 : index === 2 ? 206 : 102} r="18" style={{ fill: SVG_COLORS.bgCard, stroke: SVG_COLORS.border }} />
      ))}
      {[236, 308, 472].map((x, index) => (
        <polygon
          key={`flow-${x}`}
          points={`${x},${index < 2 ? 102 : 206} ${x - 12},${index < 2 ? 95 : 199} ${x - 12},${index < 2 ? 109 : 213}`}
          style={{ fill: SVG_COLORS.accent }}
        />
      ))}
      {renderDimensionLine(164, 244, 566, 244, length)}
      {renderDimensionLine(410, 102, 410, 206, depth)}
      {renderMetricCards(diameter ? [diameter, ...(outputMetrics.length ? outputMetrics : inputMetrics)] : outputMetrics.length ? outputMetrics : inputMetrics, "Pipe summary")}
    </>
  );
}

function renderCircuitGrid(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const series = (outputMetrics.length ? outputMetrics : inputMetrics).slice(0, 3);
  const source = series[0];

  return (
    <>
      <rect x="146" y="126" width="116" height="68" rx="12" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.accent }} />
      <text x="204" y="151" textAnchor="middle" style={{ fill: SVG_COLORS.text1 }} fontSize="12" fontWeight="600">
        Source
      </text>
      <text x="204" y="175" textAnchor="middle" style={{ fill: SVG_COLORS.text3 }} fontSize="12" fontFamily="var(--mono)">
        {source ? formatNumber(source.value) : "Live"}
      </text>
      {[110, 176, 242].map((y, index) => (
        <g key={`node-${y}`}>
          <line x1="262" y1="160" x2="390" y2={y + 25} style={{ stroke: SVG_COLORS.accent }} strokeWidth="2" />
          <rect x="390" y={y} width="154" height="52" rx="10" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
          <text x="406" y={y + 22} style={{ fill: SVG_COLORS.text1 }} fontSize="12">
            {series[index + 1]?.label ?? `Load ${index + 1}`}
          </text>
          <text x="406" y={y + 38} style={{ fill: SVG_COLORS.text3 }} fontSize="11" fontFamily="var(--mono)">
            {series[index + 1] ? `${formatNumber(series[index + 1].value)} ${series[index + 1].unit}`.trim() : "Awaiting values"}
          </text>
        </g>
      ))}
      {renderMetricCards(outputMetrics.length ? outputMetrics : inputMetrics, "Electrical summary")}
    </>
  );
}

function renderAirflow(inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const airflow = getMetricByKeywords(outputMetrics.length ? outputMetrics : inputMetrics, ["cfm", "air", "flow", "load", "ton"]);
  const span = getMetricByKeywords(inputMetrics, ["length", "width", "area"]);

  return (
    <>
      <rect x="210" y="128" width="136" height="64" rx="12" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.accent }} />
      <text x="278" y="154" textAnchor="middle" style={{ fill: SVG_COLORS.text1 }} fontSize="12" fontWeight="600">
        Air handler
      </text>
      <text x="278" y="176" textAnchor="middle" style={{ fill: SVG_COLORS.text3 }} fontSize="12" fontFamily="var(--mono)">
        {airflow ? `${formatNumber(airflow.value)} ${airflow.unit}`.trim() : "Balanced flow"}
      </text>
      <path d="M 346 160 H 470" style={{ stroke: SVG_COLORS.bgHover }} strokeWidth="22" strokeLinecap="round" />
      <path d="M 470 160 V 96 M 470 160 V 224" style={{ stroke: SVG_COLORS.bgHover }} strokeWidth="18" strokeLinecap="round" />
      {[
        { x: 520, y: 96, label: "Supply A" },
        { x: 520, y: 224, label: "Supply B" },
        { x: 520, y: 160, label: "Return" },
      ].map((node) => (
        <g key={node.label}>
          <line x1="470" y1="160" x2={node.x} y2={node.y} style={{ stroke: SVG_COLORS.accent }} strokeWidth="2" />
          <rect x={node.x} y={node.y - 18} width="118" height="36" rx="10" style={{ fill: SVG_COLORS.bgHover, stroke: SVG_COLORS.border }} />
          <text x={node.x + 59} y={node.y + 4} textAnchor="middle" style={{ fill: SVG_COLORS.text2 }} fontSize="11">
            {node.label}
          </text>
        </g>
      ))}
      {span ? <text x="226" y="224" style={{ fill: SVG_COLORS.text2 }} fontSize="12">{`${span.label}: ${formatNumber(span.value)} ${span.unit}`.trim()}</text> : null}
      {renderMetricCards(outputMetrics.length ? outputMetrics : inputMetrics, "HVAC summary")}
    </>
  );
}

function renderBlueprint(calculator: CalculatorDiagramProps["calculator"], inputMetrics: DiagramMetric[], outputMetrics: DiagramMetric[]) {
  const summary = outputMetrics.length ? outputMetrics : inputMetrics;

  return (
    <>
      <rect x="144" y="72" width="468" height="186" rx="18" style={{ fill: SVG_COLORS.bgInput, stroke: SVG_COLORS.border }} />
      <rect x="176" y="106" width="404" height="118" rx="14" style={{ fill: SVG_COLORS.bgCard, stroke: SVG_COLORS.border }} strokeDasharray="8 6" />
      <text x="204" y="138" style={{ fill: SVG_COLORS.text1 }} fontSize="18" fontWeight="600">
        {calculator.name}
      </text>
      <text x="204" y="166" style={{ fill: SVG_COLORS.text2 }} fontSize="13">
        Diagram mode is generated from the active tool schema.
      </text>
      <text x="204" y="196" style={{ fill: SVG_COLORS.text3 }} fontSize="12" fontFamily="var(--mono)">
        {calculator.formula_display.length > 56
          ? `${calculator.formula_display.slice(0, 56)}…`
          : calculator.formula_display}
      </text>
      {renderMetricCards(summary, "Tool summary")}
    </>
  );
}

function resolveDiagramMode(
  calculator: CalculatorDiagramProps["calculator"],
  inputMetrics: DiagramMetric[]
): DiagramMode {
  const slugText = `${calculator.slug} ${calculator.name} ${calculator.category}`.toLowerCase();
  const hasPlanDimensions =
    Boolean(getMetricByKeywords(inputMetrics, ["length", "span", "run"])) &&
    Boolean(getMetricByKeywords(inputMetrics, ["width", "breadth", "height"]));
  const hasDepth = Boolean(getMetricByKeywords(inputMetrics, ["depth", "thickness", "height"]));

  if (calculator.category === "plumbing" || /(pipe|plumb|drain|water|sewer)/.test(slugText)) {
    return "pipe_run";
  }

  if (calculator.category === "electrical" || /(wire|cable|circuit|current|voltage|electrical|power)/.test(slugText)) {
    return "circuit_grid";
  }

  if (calculator.category === "hvac" || /(duct|air|cfm|hvac|cooling|heating|ventilation)/.test(slugText)) {
    return "airflow";
  }

  if (calculator.category === "roofing" || /(roof|shingle|pitch)/.test(slugText)) {
    return "roof_plan";
  }

  if (calculator.visual_type !== "bar_chart" && calculator.visual_type !== "none") {
    return calculator.visual_type;
  }

  if (/(mix|ratio|sand|cement|plaster|paint|mortar)/.test(slugText)) {
    return "pie_chart";
  }

  if ((calculator.category === "concrete" || calculator.category === "earthwork" || calculator.category === "brickwork") && hasPlanDimensions && hasDepth) {
    return "volume_box";
  }

  if ((calculator.category === "flooring" || calculator.category === "painting" || calculator.category === "site_survey" || calculator.category === "cost_estimator") && hasPlanDimensions) {
    return "area_grid";
  }

  if ((calculator.category === "steel_rcc" || calculator.category === "structural") && (hasDepth || /(beam|column|steel|rebar|load|force)/.test(slugText))) {
    return "force_diagram";
  }

  if (hasPlanDimensions) {
    return hasDepth ? "volume_box" : "area_grid";
  }

  if (calculator.visual_type === "none") {
    return "blueprint";
  }

  return calculator.visual_type;
}

export default function CalculatorDiagram({ calculator, inputs, outputs, unitSystem }: CalculatorDiagramProps) {
  const inputMetrics = getMetricsFromFields(calculator.inputs, inputs, unitSystem);
  const outputMetrics = getMetricsFromFields(calculator.outputs, outputs, unitSystem);
  const diagramMode = resolveDiagramMode(calculator, inputMetrics);
  const footerMetrics = (outputMetrics.length ? outputMetrics : inputMetrics).slice(0, 4);

  let content: React.ReactNode;

  switch (diagramMode) {
    case "volume_box":
      content = renderVolumeBox(inputMetrics, outputMetrics);
      break;
    case "area_grid":
      content = renderAreaGrid(inputMetrics, outputMetrics);
      break;
    case "bar_chart":
      content = renderBarChart(inputMetrics, outputMetrics);
      break;
    case "pie_chart":
      content = renderPieChart(inputMetrics, outputMetrics);
      break;
    case "force_diagram":
      content = renderForceDiagram(inputMetrics, outputMetrics);
      break;
    case "roof_plan":
      content = renderRoofPlan(inputMetrics, outputMetrics);
      break;
    case "pipe_run":
      content = renderPipeRun(inputMetrics, outputMetrics);
      break;
    case "circuit_grid":
      content = renderCircuitGrid(inputMetrics, outputMetrics);
      break;
    case "airflow":
      content = renderAirflow(inputMetrics, outputMetrics);
      break;
    default:
      content = renderBlueprint(calculator, inputMetrics, outputMetrics);
      break;
  }

  return (
    <section className={s.diagram} aria-label={`${calculator.name} diagram preview`}>
      <div className={s.diagramTop}>
        <div>
          <div className={s.diagramEyebrow}>Live diagram</div>
          <h2 className={s.diagramTitle}>Aligned with the active calculator</h2>
        </div>
        <div className={s.diagramFormula}>{calculator.formula_display}</div>
      </div>

      <div className={s.diagramCanvas}>
        <svg viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} className={s.diagramSvg} role="img" preserveAspectRatio="xMidYMid meet">
          <title>{calculator.name} preview diagram</title>
          {renderGrid()}
          {content}
        </svg>
      </div>

      <div className={s.diagramFooter}>
        <div className={s.diagramMetrics}>
          {footerMetrics.length > 0 ? (
            footerMetrics.map((metric) => (
              <div key={metric.id} className={s.diagramMetric}>
                <span className={s.diagramMetricLabel}>{metric.label}</span>
                <span className={s.diagramMetricValue}>
                  {formatNumber(metric.value)}
                  {metric.unit ? ` ${metric.unit}` : ""}
                </span>
              </div>
            ))
          ) : (
            <div className={s.diagramMetric}>
              <span className={s.diagramMetricLabel}>Preview</span>
              <span className={s.diagramMetricValue}>Updates as you enter values</span>
            </div>
          )}
        </div>
        <p className={s.diagramNote}>The preview refreshes from current inputs and result values without adding extra page weight.</p>
      </div>
    </section>
  );
}
