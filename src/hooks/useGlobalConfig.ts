/* ═══════════════════════════════════════════════════════════════
   FILE: hooks/useGlobalConfig.ts
   TYPE: NEW — Safe to add, touches nothing existing
   PURPOSE: Hook to consume GlobalConfigContext
   ═══════════════════════════════════════════════════════════════ */

'use client';

import { useContext } from 'react';
import { GlobalConfigContext } from '@/components/GlobalConfigProvider';

export function useGlobalConfig() {
  const ctx = useContext(GlobalConfigContext);
  if (!ctx) {
    throw new Error('useGlobalConfig must be used within a GlobalConfigProvider');
  }
  return ctx;
}
