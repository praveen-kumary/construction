/* ─────────────────────────────────
   FILE: CategoryIcons.tsx
   WHAT CHANGED:
   • 12 inline SVG category icons (24x24)
   • All use currentColor, strokeWidth 1.5
   • aria-hidden, focusable=false
   ───────────────────────────────── */

import React from 'react';

const iconProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
};

export function ConcreteIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="6" width="18" height="3" rx="1" />
      <rect x="3" y="11" width="18" height="3" rx="1" />
      <rect x="3" y="16" width="18" height="3" rx="1" />
    </svg>
  );
}

export function BrickIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="7" height="4" rx="0.5" />
      <rect x="11" y="5" width="10" height="4" rx="0.5" />
      <rect x="3" y="10" width="10" height="4" rx="0.5" />
      <rect x="14" y="10" width="7" height="4" rx="0.5" />
      <rect x="3" y="15" width="7" height="4" rx="0.5" />
      <rect x="11" y="15" width="10" height="4" rx="0.5" />
    </svg>
  );
}

export function SteelIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 4h12M6 20h12" />
      <path d="M8 4v16M16 4v16" />
      <path d="M8 12h8" />
    </svg>
  );
}

export function PlumbingIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 6v6a6 6 0 006 6h6" />
      <path d="M15 15l3 3m0-3l-3 3" />
    </svg>
  );
}

export function ElectricalIcon() {
  return (
    <svg {...iconProps}>
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="none" />
    </svg>
  );
}

export function RoofingIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 20h18M4 20l8-14 8 14" />
    </svg>
  );
}

export function EarthworkIcon() {
  return (
    <svg {...iconProps}>
      <path d="M14 20l-4-14" />
      <path d="M7 6h6l-2 4H7" />
      <path d="M10 20h8" />
    </svg>
  );
}

export function FlooringIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  );
}

export function PaintIcon() {
  return (
    <svg {...iconProps}>
      <rect x="6" y="3" width="12" height="4" rx="1" />
      <rect x="10" y="7" width="4" height="10" rx="0.5" />
      <path d="M8 17h8v2a1 1 0 01-1 1H9a1 1 0 01-1-1v-2z" />
    </svg>
  );
}

export function HVACIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 010 16" strokeDasharray="3 3" />
      <path d="M14 9c-2 1-2 5 0 6" />
    </svg>
  );
}

export function StructuralIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3L3 21h18L12 3z" />
      <path d="M7.5 15h9M9.75 9h4.5" />
    </svg>
  );
}

export function AIToolsIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 2l5.196 3v6L12 14 6.804 11V5L12 2z" />
      <circle cx="12" cy="8" r="2" />
      <path d="M12 14v4M8 18h8" />
    </svg>
  );
}

export function AllToolsIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5v2M12 17v2M5 12h2M17 12h2M7.05 7.05l1.41 1.41M15.54 15.54l1.41 1.41M7.05 16.95l1.41-1.41M15.54 8.46l1.41-1.41" />
    </svg>
  );
}

export const CATEGORY_ICON_MAP: Record<string, React.FC> = {
  all: AllToolsIcon,
  concrete: ConcreteIcon,
  brickwork: BrickIcon,
  steel_rcc: SteelIcon,
  plastering: PlumbingIcon,
  cost_estimator: EarthworkIcon,
  flooring: FlooringIcon,
  roofing: RoofingIcon,
  site_survey: StructuralIcon,
};
