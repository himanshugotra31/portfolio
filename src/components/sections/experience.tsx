"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { roles } from "@/content/experience";
import { cn } from "@/lib/utils";

/**
 * Experience as a list/detail switcher: choose a role on the left, read it on
 * the right. Each role has its own link (#role-...) so it can be shared directly.
 */
export function Experience() {
  const [activeId, setActiveId] = useState(roles[0]?.id);
  const reduce = useReducedMotion();
  const role = roles.find((r) => r.id === activeId) ?? roles[0];

  // Open the right role when the page is loaded with a #role-... hash.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (roles.some((r) => r.id === id)) setActiveId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const select = (id: string) => {
    setActiveId(id);
    history.replaceState(null, "", `#${id}`);
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = roles[(index + delta + roles.length) % roles.length];
    select(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <Section id="experience" label="Experience" title="Where I've worked">
      <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12">
        <div role="tablist" aria-label="Roles" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {roles.map((r, i) => {
            const selected = r.id === role.id;
            return (
              <button
                key={r.id}
                id={`tab-${r.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${r.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(r.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "group relative min-w-[13rem] shrink-0 rounded-panel border px-4 py-3.5 text-left motion-safe:transition-colors lg:min-w-0",
                  selected
                    ? "border-line-strong bg-surface"
                    : "border-transparent hover:bg-surface/60",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-1/2 hidden h-8 w-0.5 -translate-y-1/2 rounded-full transition-colors lg:block",
                    selected ? "bg-accent" : "bg-transparent",
                  )}
                />
                <span className={cn("block font-medium", selected ? "text-ink" : "text-muted group-hover:text-ink")}>
                  {r.organization}
                </span>
                <span className="mt-0.5 block text-sm text-subtle">
                  {r.title}
                  {r.period ? `, ${shortPeriod(r.period)}` : ""}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative rounded-panel border border-line-strong bg-surface p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={role.id}
              id={`panel-${role.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${role.id}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="text-2xl font-semibold">{role.title}</h3>
                  <p className="mt-1 text-muted">{role.organization}</p>
                </div>
                <div className="text-sm text-subtle sm:text-right">
                  {role.period ? <p className="text-ink">{role.period}</p> : null}
                  <p>{[role.kind, role.location].filter(Boolean).join(", ")}</p>
                </div>
              </div>

              <p className="mt-5 max-w-[65ch] text-lg leading-relaxed">{role.summary}</p>

              {role.highlights.length ? (
              <ul className="mt-5 space-y-2.5">
                {role.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-muted">
                    <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              ) : null}

              {role.stack?.length ? <TagList items={role.stack} className="mt-6" /> : null}
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

/** "Mar 2023 to present" becomes "2023 to now" */
function shortPeriod(period: string) {
  const years = period.match(/\d{4}/g) ?? [];
  const ongoing = /present/i.test(period);
  if (!years.length) return period;
  return ongoing ? `${years[0]} to now` : [...new Set(years)].join(" to ");
}
