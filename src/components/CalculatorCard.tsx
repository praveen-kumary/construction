/* CalculatorCard.tsx
   Reusable calculator card for dashboard and related tools.
   Dependencies: Next Link, icons/index.ts. */

import Link from "next/link";
import { ArrowRight } from "@/components/icons";

type CalculatorCardProps = {
  href: string;
  title: string;
  description: string;
  category: string;
  standard: string;
  icon: React.ReactNode;
  dotColor: string;
};

export default function CalculatorCard({
  href,
  title,
  description,
  category,
  standard,
  icon,
  dotColor,
}: CalculatorCardProps) {
  return (
    <Link
      href={href}
      style={{
        background: "var(--bg-card)",
        padding: "var(--sp-4)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--sp-3)",
        position: "relative",
        animation: "fadeUp 200ms ease both",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--sp-3)" }}>
        <div
          style={{
            width: "28px",
            height: "28px",
            background: "var(--bg-input)",
            border: "0.5px solid var(--border)",
            borderRadius: "var(--r-xs)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-2)",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "10px",
            fontWeight: 600,
            color: dotColor,
            background: "color-mix(in srgb, currentColor 8%, transparent)",
            padding: "1px 6px",
            borderRadius: "var(--r-xs)",
          }}
        >
          <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: dotColor }} />
          {category}
        </span>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--sp-1)" }}>
        <h3
          style={{
            fontSize: "var(--t-14)",
            fontWeight: "var(--weight-medium)",
            color: "var(--text-1)",
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "var(--t-12)",
            color: "var(--text-2)",
            lineHeight: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "var(--sp-3)",
          borderTop: "0.5px solid var(--border)",
          marginTop: "auto",
        }}
      >
        <span style={{ fontSize: "10px", color: "var(--text-4)", fontFamily: "var(--mono)" }}>{standard}</span>
        <span style={{ display: "flex", alignItems: "center", gap: "3px", fontSize: "var(--t-12)", color: "var(--accent)" }}>
          Open
          <ArrowRight size={12} strokeWidth={1.5} aria-hidden={true} />
        </span>
      </div>
    </Link>
  );
}
