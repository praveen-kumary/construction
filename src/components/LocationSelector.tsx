/* LocationSelector.tsx
   Topbar market selector for global pricing and standards context.
   Dependencies: GlobalConfigProvider, global-config.ts, location-selector.module.css. */

'use client';

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "@/components/icons";
import { useGlobalConfig } from "@/hooks/useGlobalConfig";
import { MARKETS, type MarketCode } from "@/lib/global-config";
import s from "@/styles/location-selector.module.css";

const MARKET_ORDER: MarketCode[] = ["US", "GB", "IN", "AE", "AU", "CA", "DE", "ROW"];

export default function LocationSelector() {
  const { market, setMarket } = useGlobalConfig();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointer = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointer);
    return () => window.removeEventListener("mousedown", handlePointer);
  }, []);

  const current = MARKETS[market];

  return (
    <div ref={ref} className={s.wrapper}>
      <button type="button" className={s.trigger} onClick={() => setOpen((value) => !value)}>
        <span className={s.flag}>{current.flag}</span>
        <span className={s.marketName}>{current.name}</span>
        <ChevronDown size={14} strokeWidth={1.5} aria-hidden={true} />
      </button>

      {open ? (
        <div className={s.dropdown}>
          {MARKET_ORDER.map((code) => {
            const option = MARKETS[code];
            return (
              <button
                key={code}
                type="button"
                className={`${s.option} ${market === code ? s.active : ""}`}
                onClick={() => {
                  setMarket(code);
                  setOpen(false);
                }}
              >
                <span className={s.flag}>{option.flag}</span>
                <span>{option.name}</span>
                {market === code ? <span className={s.check}>✓</span> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
