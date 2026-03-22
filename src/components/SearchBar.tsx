/* SearchBar.tsx
   Global calculator search with keyboard hint, dropdown results, and mobile overlay.
   Dependencies: AUTO_CALCULATORS, Next navigation, icons/index.ts. */

'use client';

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AUTO_CALCULATORS } from "@/lib/auto-calculators";
import { ArrowRight, Search } from "@/components/icons";

type SearchBarProps = {
  compact?: boolean;
};

export default function SearchBar({ compact = false }: SearchBarProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [];
    }

    return AUTO_CALCULATORS.filter((calc) => {
      const description = calc.description || calc.desc || "";
      return calc.name.toLowerCase().includes(q) || description.toLowerCase().includes(q);
    }).slice(0, 10);
  }, [query]);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isShortcut) return;

      event.preventDefault();
      if (window.innerWidth < 768) {
        setMobileOpen(true);
      } else {
        setOpen(true);
        const input = containerRef.current?.querySelector("input");
        input?.focus();
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("mousedown", handleClick);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("mousedown", handleClick);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(false);
      setMobileOpen(false);
      setQuery("");
    }, 0);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  const dropdown = (
    <div
      style={{
        position: "absolute",
        top: "calc(100% + 6px)",
        left: 0,
        right: 0,
        background: "var(--bg-panel)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--r-md)",
        maxHeight: "420px",
        overflowY: "auto",
        zIndex: 500,
        animation: "dropIn 120ms ease",
      }}
    >
      {results.length > 0 ? (
        results.map((result) => (
          <Link
            key={result.id}
            href={`/calculators/${result.category}/${result.slug}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--sp-3)",
              padding: "var(--sp-3) var(--sp-4)",
              minHeight: "44px",
              borderBottom: "0.5px solid var(--border)",
            }}
          >
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "var(--r-xs)",
                border: "0.5px solid var(--border)",
                background: "var(--bg-input)",
                display: "grid",
                placeItems: "center",
                color: "var(--text-2)",
                flexShrink: 0,
              }}
            >
              <Search size={14} strokeWidth={1.5} aria-hidden={true} />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", fontSize: "var(--t-13)", color: "var(--text-1)" }}>{result.name}</span>
              <span style={{ display: "block", fontSize: "var(--t-11)", color: "var(--text-3)" }}>{result.category}</span>
            </span>
            <span style={{ color: "var(--accent)" }}>
              <ArrowRight size={12} strokeWidth={1.5} aria-hidden={true} />
            </span>
          </Link>
        ))
      ) : (
        <div
          style={{
            padding: "var(--sp-8)",
            textAlign: "center",
            color: "var(--text-3)",
            fontSize: "var(--t-13)",
          }}
        >
          No calculators match your search.
        </div>
      )}
    </div>
  );

  const input = (
    <div ref={containerRef} style={{ position: "relative", display: "flex", alignItems: "center", width: "100%" }}>
      <Search
        size={14}
        strokeWidth={1.5}
        aria-hidden={true}
        style={{ position: "absolute", left: "10px", color: "var(--text-3)" }}
      />
      <input
        type="text"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        placeholder="Search 150+ calculators"
        style={{
          width: "100%",
          height: compact ? "32px" : "44px",
          background: "var(--bg-input)",
          border: "0.5px solid var(--border)",
          borderRadius: "var(--r-sm)",
          padding: "0 var(--sp-3) 0 var(--sp-8)",
          fontSize: compact ? "var(--t-13)" : "16px",
          color: "var(--text-1)",
        }}
      />
      {compact ? (
        <span
          style={{
            position: "absolute",
            right: "var(--sp-3)",
            fontSize: "10px",
            color: "var(--text-4)",
            background: "var(--bg-panel)",
            border: "0.5px solid var(--border)",
            borderRadius: "var(--r-xs)",
            padding: "1px 5px",
            fontFamily: "var(--mono)",
          }}
        >
          ⌘K
        </span>
      ) : null}
      {open && query.trim() ? dropdown : null}
    </div>
  );

  if (compact) {
    return input;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        style={{
          display: "none",
        }}
      />
      {input}
      {mobileOpen ? (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 400,
            background: "var(--bg)",
            padding: "var(--sp-4)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "var(--sp-3)", marginBottom: "var(--sp-4)" }}>
            <div style={{ flex: 1 }}>{input}</div>
            <button type="button" onClick={() => setMobileOpen(false)} style={{ color: "var(--text-2)", minHeight: "44px" }}>
              Cancel
            </button>
          </div>
          <div style={{ color: "var(--text-3)", fontSize: "var(--t-12)" }}>Recent and live search results appear here.</div>
        </div>
      ) : null}
    </>
  );
}
