/* Logo.tsx
   Inline CivDeck brand mark and wordmark.
   Dependencies: React. */

import React from "react";

type LogoProps = {
  showProBadge?: boolean;
};

export default function Logo({ showProBadge = false }: LogoProps) {
  return (
    <div
      style={{
        height: "52px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        minWidth: 0,
      }}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M4 4H11V8H9V20H11V24H4V20H6V8H4V4Z" fill="#3B82F6" />
        <path d="M17 4H24V8H22V20H24V24H17V20H19V8H17V4Z" fill="#1D4ED8" />
        <path d="M9 11H19V17H9V11Z" fill="#2563EB" />
      </svg>
      <div style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
        <span
          style={{
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "-0.025em",
            color: "var(--text-1)",
            whiteSpace: "nowrap",
          }}
        >
          CivDeck
        </span>
        {showProBadge ? (
          <span
            style={{
              marginLeft: "6px",
              padding: "1px 5px",
              borderRadius: "var(--r-xs)",
              border: "0.5px solid rgba(59,130,246,0.25)",
              background: "var(--accent-10)",
              color: "var(--accent)",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Pro
          </span>
        ) : null}
      </div>
    </div>
  );
}
