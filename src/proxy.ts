/**
 * Proxy — URL Normalization
 * Prevent duplicate content by normalizing host, trailing slashes, and casing.
 */

import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  let changed = false;

  if (url.hostname.startsWith("www.")) {
    url.hostname = url.hostname.replace("www.", "");
    changed = true;
  }

  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.slice(0, -1);
    changed = true;
  }

  if (!url.pathname.startsWith("/api/") && !url.pathname.startsWith("/_next/")) {
    const lower = url.pathname.toLowerCase();
    if (url.pathname !== lower) {
      url.pathname = lower;
      changed = true;
    }
  }

  if (changed) {
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest.json|icon-.*\\.png|sw\\.js).*)",
  ],
};
