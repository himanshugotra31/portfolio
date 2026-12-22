import { getContributions } from "@/lib/github";
import { site } from "@/config/site.config";
import { GitHubIcon } from "@/components/ui/icons";

const levelClass = [
  "bg-line/70",
  "bg-accent/25",
  "bg-accent/45",
  "bg-accent/70",
  "bg-accent",
] as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * GitHub contribution heatmap. Rendered on the server and cached for a day.
 * Shown only when site.features.showGithub is true. Renders nothing if the
 * data can't be loaded.
 */
export async function GitHubActivity({ username }: { username: string }) {
  const data = await getContributions(username);
  if (!data) return null;

  // Month labels at the first week that starts in a new month.
  const monthLabels = data.weeks.map((week, i) => {
    const month = new Date(`${week[0].date}T00:00:00Z`).getUTCMonth();
    const prev = i > 0 ? new Date(`${data.weeks[i - 1][0].date}T00:00:00Z`).getUTCMonth() : -1;
    return month !== prev ? MONTHS[month] : "";
  });

  return (
    <div className="rounded-panel border border-line bg-surface/50 p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-lg font-medium">
          {data.total.toLocaleString("en-IN")} contributions in the last year
        </p>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <GitHubIcon className="size-4" />
          {username}
        </a>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="inline-grid min-w-max gap-[3px]" style={{ gridTemplateColumns: `repeat(${data.weeks.length}, 11px)` }}>
          {monthLabels.map((label, i) => (
            <span key={`m-${i}`} aria-hidden="true" className="h-4 overflow-visible whitespace-nowrap text-[10px] text-subtle">
              {label}
            </span>
          ))}
          {Array.from({ length: 7 }).map((_, row) =>
            data.weeks.map((week, col) => {
              const day = week[row];
              if (!day) return <span key={`e-${row}-${col}`} />;
              return (
                <span
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                  className={`size-[11px] rounded-[2px] ${levelClass[day.level]}`}
                />
              );
            }),
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-subtle" aria-hidden="true">
        Less
        {levelClass.map((c) => (
          <span key={c} className={`size-[11px] rounded-[2px] ${c}`} />
        ))}
        More
      </div>
    </div>
  );
}
