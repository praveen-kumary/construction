/**
 * Robots.txt Configuration
 * ────────────────────────
 * What: Controls crawler access.
 * SEO Impact: HIGH — Prevents indexing of private routes while ensuring calculator discovery.
 */

import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard/", "/api/", "/_next/"],
      },
    ],
    sitemap: "https://buildcalcpro.com/sitemap.xml",
  };
}
