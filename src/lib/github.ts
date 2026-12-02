import "server-only";

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type ContributionCalendar = { total: number; weeks: ContributionDay[][] };

const DAY = 24 * 60 * 60 * 1000;

/**
 * Fetches the last year of public GitHub contributions.
 * - With GITHUB_TOKEN: uses the GraphQL API (most reliable).
 * - Without a token: reads the public contributions calendar.
 * Results are cached and refreshed once a day. Returns null on any failure,
 * so the section quietly hides instead of breaking the page.
 */
export async function getContributions(username: string): Promise<ContributionCalendar | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    return token ? await fromGraphQL(username, token) : await fromPublicCalendar(username);
  } catch (error) {
    console.warn(`[github] Could not load contributions for ${username}:`, error);
    return null;
  }
}

async function fromGraphQL(username: string, token: string): Promise<ContributionCalendar | null> {
  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error(`GitHub GraphQL responded ${res.status}`);
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const levels: Record<string, ContributionDay["level"]> = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      w.contributionDays.map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: levels[d.contributionLevel] ?? 0,
      })),
    ),
  };
}

async function fromPublicCalendar(username: string): Promise<ContributionCalendar | null> {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
    headers: { "User-Agent": "portfolio-contributions" },
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  return parseCalendarHtml(await res.text());
}

/** Exported for testing. */
export function parseCalendarHtml(html: string): ContributionCalendar | null {
  // Tooltip text holds the counts: "3 contributions on May 2nd." / "No contributions on …"
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^(\d+)/);
    counts.set(m[1], n ? Number(n[1]) : 0);
  }

  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const tag = m[0];
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0) as ContributionDay["level"];
    const id = tag.match(/id="([^"]+)"/)?.[1];
    if (!date) continue;
    days.push({ date, level, count: (id && counts.get(id)) || 0 });
  }
  if (!days.length) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const total = totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : days.reduce((s, d) => s + d.count, 0);

  // Group into Sunday-first weeks, padding the first week so rows line up with weekdays.
  const weeks: ContributionDay[][] = [];
  let week: ContributionDay[] = [];
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  for (let i = 0; i < firstWeekday; i++) {
    const date = new Date(Date.parse(`${days[0].date}T00:00:00Z`) - (firstWeekday - i) * DAY);
    week.push({ date: date.toISOString().slice(0, 10), count: 0, level: 0 });
  }
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return { total, weeks };
}
