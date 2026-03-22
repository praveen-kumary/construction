/* layout.tsx
   Root app layout, metadata, font setup, and shell mounting.
   Dependencies: next/font/google, globals.css, AppShell, world/config providers. */

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import AppShell from "@/components/AppShell";
import { GlobalConfigProvider } from "@/components/GlobalConfigProvider";
import { WorldProvider } from "@/components/WorldProvider";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--mono",
});

export const viewport: Viewport = {
  themeColor: "#0A0C10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "CivDeck | 150+ Construction Calculators",
    template: "%s | CivDeck",
  },
  description:
    "Professional construction calculators for concrete, masonry, steel, costing, and field planning across global markets.",
  metadataBase: new URL("https://buildcalcpro.com"),
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "CivDeck",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <WorldProvider>
          <GlobalConfigProvider>
            <AppShell>{children}</AppShell>
          </GlobalConfigProvider>
        </WorldProvider>
      </body>
    </html>
  );
}
