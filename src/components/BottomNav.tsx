/* BottomNav.tsx
   Mobile-only bottom navigation for the most common app destinations.
   Dependencies: Next Link, icons/index.ts, bottomnav.module.css. */

'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleDollarSign, Grid3x3, Layers, Menu, Columns2 } from "@/components/icons";
import s from "@/styles/bottomnav.module.css";

type BottomNavProps = {
  onMenuClick: () => void;
};

export default function BottomNav({ onMenuClick }: BottomNavProps) {
  const pathname = usePathname();

  const items = [
    { id: "home", label: "Home", href: "/", icon: Grid3x3 },
    { id: "concrete", label: "Concrete", href: "/calculators/concrete/cement-quantity-calculator", icon: Layers },
    { id: "steel", label: "Steel", href: "/calculators/steel_rcc/rebar-weight-calculator", icon: Columns2 },
    { id: "cost", label: "Cost", href: "/rates/us", icon: CircleDollarSign },
  ];

  return (
    <nav className={`${s.bottomNav} bottomNav`}>
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href || pathname.startsWith(item.href);
        return (
          <Link key={item.id} href={item.href} className={`${s.navItem} ${active ? s.navItemActive : ""}`}>
            <span className={s.navIcon}>
              <Icon size={20} strokeWidth={1.5} aria-hidden={true} />
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
      <button type="button" className={s.navItem} onClick={onMenuClick}>
        <span className={s.navIcon}>
          <Menu size={20} strokeWidth={1.5} aria-hidden={true} />
        </span>
        <span>More</span>
      </button>
    </nav>
  );
}
