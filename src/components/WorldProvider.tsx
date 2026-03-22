'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { WorldContext } from '@/lib/types';
import { detectWorldContext, FALLBACK_CONTEXT } from '@/lib/world-awareness';

const WorldContextObj = createContext<WorldContext | null>(null);

export function WorldProvider({ children }: { children: React.ReactNode }) {
  const [context, setContext] = useState<WorldContext>(FALLBACK_CONTEXT);

  useEffect(() => {
    let mounted = true;

    detectWorldContext().then((resolvedContext) => {
      if (mounted) {
        setContext(resolvedContext);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <WorldContextObj.Provider value={context}>
      {children}
    </WorldContextObj.Provider>
  );
}

export function useWorld() {
  const ctx = useContext(WorldContextObj);
  if (!ctx) throw new Error("useWorld must be used within a WorldProvider");
  return ctx;
}
