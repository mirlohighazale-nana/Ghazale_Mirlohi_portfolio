import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { PawCursor } from "@/components/paw-cursor";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/data/portfolio";
import "@/styles/globals.css";

const spicySale = localFont({
  src: "./fonts/spicy-sale.otf",
  variable: "--font-spicy-sale",
  weight: "400",
  display: "swap",
  adjustFontFallback: "Arial",
});

const piecah = localFont({
  src: "./fonts/piecah-demo.otf",
  variable: "--font-piecah",
  weight: "400",
  display: "swap",
  adjustFontFallback: "Arial",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: profile.intro,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${spicySale.variable} ${piecah.variable} ${dmSans.variable}`}>
      <body id="home">
        <PawCursor />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
