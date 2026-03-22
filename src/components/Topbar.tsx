/* Topbar.tsx
   Sticky top application bar with search, location, notifications, and account controls.
   Dependencies: SearchBar, LocationSelector, icons/index.ts, topbar.module.css. */

'use client';

import React from "react";
import LocationSelector from "@/components/LocationSelector";
import SearchBar from "@/components/SearchBar";
import { Bell, CircleUser, Menu } from "@/components/icons";
import s from "@/styles/topbar.module.css";

type TopbarProps = {
  onMenuClick: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className={`${s.topbar} topbar`}>
      <button type="button" className={s.menuBtn} onClick={onMenuClick} aria-label="Open menu">
        <Menu size={18} strokeWidth={1.5} aria-hidden={true} />
      </button>

      <div className={s.searchCenter}>
        <SearchBar compact />
      </div>

      <div className={s.spacer} />

      <div className={s.topbarRight}>
        <LocationSelector />
        <button type="button" className={s.iconButton} aria-label="Notifications">
          <Bell size={15} strokeWidth={1.5} aria-hidden={true} />
        </button>
        <button type="button" className={s.ctaButton}>
          Get Quotes
        </button>
        <div className={s.avatar} aria-label="User menu">
          <CircleUser size={15} strokeWidth={1.5} aria-hidden={true} />
        </div>
      </div>
    </header>
  );
}
