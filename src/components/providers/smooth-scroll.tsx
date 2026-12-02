"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Smooth scrolling with Lenis. Same-page anchor links (#about, #work…) are
 * animated too. Skipped entirely for visitors who prefer reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      autoRaf: true,
      anchors: true, // offset comes from scroll-padding-top in globals.css
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
