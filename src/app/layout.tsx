import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Google_Sans } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { seo, site } from "@/config/site.config";
import { shareImage } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";

// Google Sans for the whole site. next/font downloads it at build time and serves it
// from this site, so visitors' browsers make no requests to Google.
const googleSans = Google_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-google-sans",
});

// All values come from src/config/site.config.ts (seo and site); the share image from src/lib/seo.ts.

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: seo.title,
    description: seo.description,
    locale: seo.locale,
    images: [shareImage],
  },
  twitter: {
    card: "summary",
    title: seo.title,
    description: seo.description,
    images: [site.photo.src],
  },
  robots: { index: true, follow: true },
  // English only: stops Google Chrome from offering to translate the page.
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#14171a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4f1" },
  ],
};

/**
 * Runs in <head>, before anything is drawn: applies a theme the visitor saved
 * with the toggle. Without a saved choice the server-rendered default stays.
 * Keep the storage key in sync with theme-provider.tsx ("theme").
 */
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){var d=document.documentElement;d.classList.remove("light","dark");d.classList.add(t);d.style.colorScheme=t;}}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  email: `mailto:${site.email}`,
  url: siteUrl,
  image: `${siteUrl}${site.photo.src}`,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.countryCode },
  worksFor: { "@type": "Organization", name: site.currentCompany },
  alumniOf: { "@type": "CollegeOrUniversity", name: site.university },
  sameAs: [site.linkedin, site.github],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      // English only: tells browsers and translation tools not to translate the site.
      translate="no"
      // Server-rendered with the default theme so the first paint is already correct.
      // A saved choice is applied by next-themes' inline script before paint.
      className={`${site.defaultTheme} ${googleSans.variable}`}
      style={{ colorScheme: site.defaultTheme }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
          >
            Skip to content
          </a>
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
