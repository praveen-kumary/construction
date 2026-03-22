import Link from "next/link";
import { CALCULATORS } from "@/lib/calculators";

const POPULAR_SLUGS = [
  "concrete-volume-calculator",
  "concrete-slab-calculator",
  "brick-quantity-calculator",
  "rebar-weight-calculator",
  "tile-calculator",
  "construction-cost-calculator",
];

export default function NotFoundPage() {
  const popular = POPULAR_SLUGS
    .map((s) => CALCULATORS.find((c) => c.slug === s))
    .filter(Boolean);

  return (
    <div style={{ maxWidth: 700, margin: "var(--sp-16) auto", padding: "0 var(--sp-5)", textAlign: "center" }}>
      <h1 style={{ fontSize: "var(--text-4xl)", marginBottom: "var(--sp-2)", color: "var(--text-primary)", fontFamily: "var(--font-display)", fontWeight: 800 }}>404</h1>
      <p style={{ fontSize: "var(--text-lg)", color: "var(--text-secondary)", marginBottom: "var(--sp-8)" }}>
        This page doesn&apos;t exist. Try searching for the calculator you need:
      </p>

      <div style={{ marginBottom: "var(--sp-10)" }}>
        <input
          type="text"
          placeholder="🔍 Search calculators..."
          autoFocus
          style={{
            width: "100%",
            maxWidth: 500,
            padding: "var(--sp-4) var(--sp-5)",
            fontSize: "var(--text-md)",
            borderRadius: "var(--r-full)",
            border: "1px solid var(--border-subtle)",
            background: "var(--bg-elevated)",
            color: "var(--text-primary)",
            outline: "none",
          }}
        />
      </div>

      <h2 style={{ fontSize: "var(--text-lg)", color: "var(--text-primary)", marginBottom: "var(--sp-5)", fontWeight: 600 }}>
        Popular Calculators
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "var(--sp-4)", textAlign: "left" }}>
        {popular.map((tool) =>
          tool ? (
            <Link
              key={tool.slug}
              href={`/calculators/${tool.category}/${tool.slug}`}
              style={{
                display: "block",
                padding: "var(--sp-4)",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--r-lg)",
                textDecoration: "none",
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>{tool.emoji}</span>
              <div style={{ fontWeight: 600, color: "var(--text-primary)", marginTop: "var(--sp-2)", fontSize: "var(--text-sm)" }}>
                {tool.name}
              </div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--accent-blue)", marginTop: "var(--sp-1)", fontWeight: 600 }}>
                Open →
              </div>
            </Link>
          ) : null
        )}
      </div>

      <div style={{ marginTop: "var(--sp-10)" }}>
        <Link href="/" style={{ color: "var(--accent-blue)", fontWeight: 600, fontSize: "var(--text-md)" }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
