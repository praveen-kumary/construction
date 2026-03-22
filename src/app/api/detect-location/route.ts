/* ═══════════════════════════════════════════════════════════════
   FILE: app/api/detect-location/route.ts
   TYPE: NEW — Safe to add, touches nothing existing
   PURPOSE: Server-side geo detection from Vercel/CF headers
   ═══════════════════════════════════════════════════════════════ */

import { NextRequest, NextResponse } from 'next/server';
import { isoToMarket, MARKETS } from '@/lib/global-config';

export async function GET(request: NextRequest) {
  // Priority: Vercel → Cloudflare → default
  const countryIso =
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    'IN';

  const market = isoToMarket(countryIso);
  const marketDef = MARKETS[market];

  return NextResponse.json({
    market,
    unitSystem: marketDef.unitSystem === 'both' ? 'metric' : marketDef.unitSystem,
    currency: marketDef.currency,
    currencySymbol: marketDef.currencySymbol,
    standard: marketDef.defaultStandard,
    country: countryIso.toUpperCase(),
    region: marketDef.regions[0]?.id || 'national',
  });
}
