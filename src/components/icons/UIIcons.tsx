/* ─────────────────────────────────
   FILE: UIIcons.tsx
   WHAT CHANGED:
   • Search, Bell, Arrow, Menu, Share icons
   • All use currentColor, strokeWidth 1.5
   ───────────────────────────────── */

import React from 'react';

const p = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
};

export function SearchIcon() {
  return <svg {...p}><circle cx="11" cy="11" r="7" /><path d="M16 16l5 5" /></svg>;
}

export function BellIcon() {
  return <svg {...p}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" /></svg>;
}

export function ArrowRightIcon() {
  return <svg {...p} width={16} height={16}><path d="M5 12h14M12 5l7 7-7 7" /></svg>;
}

export function MenuIcon() {
  return <svg {...p}><path d="M3 12h18M3 6h18M3 18h18" /></svg>;
}

export function ShareIcon() {
  return <svg {...p} width={16} height={16}><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>;
}

export function CloseIcon() {
  return <svg {...p}><path d="M18 6L6 18M6 6l12 12" /></svg>;
}

export function ChevronDownIcon() {
  return <svg {...p} width={16} height={16}><path d="M6 9l6 6 6-6" /></svg>;
}

export function ThumbsUpIcon() {
  return <svg {...p} width={16} height={16}><path d="M14 9V5a3 3 0 00-6 0v4M5 11h3.5a1.5 1.5 0 001.5-1.5V9a1 1 0 011-1h2.382a2 2 0 011.894 1.368l.98 2.94A1 1 0 0114.31 14H7a2 2 0 01-2-2z" /></svg>;
}

export function ThumbsDownIcon() {
  return <svg {...p} width={16} height={16}><path d="M10 15V19a3 3 0 006 0v-4M19 13h-3.5a1.5 1.5 0 01-1.5 1.5V15a1 1 0 01-1 1H10.618a2 2 0 01-1.894-1.368l-.98-2.94A1 1 0 019.69 10H17a2 2 0 012 2z" /></svg>;
}

export function SparkleIcon() {
  return <svg {...p}><path d="M12 3v2m0 14v2M5.636 5.636l1.414 1.414m9.9 9.9l1.414 1.414M3 12h2m14 0h2M5.636 18.364l1.414-1.414m9.9-9.9l1.414-1.414" /><circle cx="12" cy="12" r="3" /></svg>;
}
