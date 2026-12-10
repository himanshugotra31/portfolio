"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

import { site } from "@/config/site.config";

/**
 * Theme handling.
 * - First visit: site.defaultTheme (light), ignoring the OS light/dark setting.
 * - After the visitor uses the toggle, their choice is saved in localStorage
 *   under "theme" and used from then on.
 * - next-themes injects a tiny script that applies the saved theme before the
 *   first paint, and the <html> element is server-rendered with the default
 *   class (see layout.tsx), so there is no flash of the other theme.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={site.defaultTheme}
      enableSystem={false}
      storageKey="theme"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
