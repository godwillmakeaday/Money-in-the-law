import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Masthead } from "@/components/masthead";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/lib/site";

const display = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  weight: "300 700",
});

const sans = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-sans",
  display: "swap",
  weight: "200 900",
});

const mono = localFont({
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — The Legal Economy, Mapped`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.descriptor,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: siteConfig.name, description: siteConfig.descriptor, url: "/", siteName: siteConfig.name, images: [{ url: "/og?title=The%20Legal%20Economy%2C%20Mapped&label=Money%20in%20the%20Law", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.descriptor },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F3EFE5", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Masthead />
        {children}
        <Footer />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, description: siteConfig.descriptor }} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url, potentialAction: { "@type": "SearchAction", target: `${siteConfig.url}/search?q={search_term_string}`, "query-input": "required name=search_term_string" } }} />
      </body>
    </html>
  );
}
