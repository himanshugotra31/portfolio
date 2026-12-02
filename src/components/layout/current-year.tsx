"use client";

import { useEffect, useState } from "react";
import { istYear } from "@/lib/date";

/**
 * The current year in IST for the footer.
 * `initialYear` is calculated on the server when the page is built, so the
 * first paint already shows a year. After loading, the browser recalculates
 * it in IST, so a page built last December still shows the new year in January.
 */
export function CurrentYear({ initialYear }: { initialYear: number }) {
  const [year, setYear] = useState(initialYear);
  useEffect(() => {
    const now = istYear();
    if (now !== initialYear) setYear(now);
  }, [initialYear]);
  return <span suppressHydrationWarning>{year}</span>;
}
