/** Time zone used for dates shown on the site (footer year, email timestamps). */
export const SITE_TIME_ZONE = "Asia/Kolkata";

/** The current year in Indian Standard Time, whatever the server's or visitor's time zone. */
export function istYear(date: Date = new Date()): number {
  return Number(new Intl.DateTimeFormat("en-IN", { timeZone: SITE_TIME_ZONE, year: "numeric" }).format(date));
}
