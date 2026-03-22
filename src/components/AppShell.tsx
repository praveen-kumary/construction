'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import BottomNav from './BottomNav';
import s from '@/styles/layout.module.css';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={s.shell}>
      <Sidebar 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />

      <div
        className={`${s.overlay} ${mobileMenuOpen ? s.overlayVisible : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <div className={s.mainWrap}>
        <Topbar onMenuClick={() => setMobileMenuOpen(true)} />
        <main className={s.content}>
          <div className={s.contentInner}>
          {children}
          </div>
        </main>
      </div>

      <BottomNav onMenuClick={() => setMobileMenuOpen(true)} />
    </div>
  );
}
