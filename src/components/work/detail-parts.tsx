import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { GitHubIcon } from "@/components/ui/icons";
import { site } from "@/config/site.config";

/**
 * Building blocks shared by the "Read the write-up" pages (/work/<slug>) and
 * the "Read more" pages (/fde/<slug>), so both look and navigate the same way.
 */

/** A titled section of a detail page. */
export function WriteupBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-4 max-w-[65ch] leading-relaxed text-muted">{children}</div>
    </section>
  );
}

/** Bullet list in the detail-page style. */
export function BulletList({ items, tone = "accent" }: { items: ReactNode[]; tone?: "accent" | "muted" }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden="true"
            className={`mt-[0.6rem] size-1.5 shrink-0 rounded-full ${tone === "accent" ? "bg-accent" : "bg-line-strong"}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Dashed note explaining that a project is a concept or still in progress. */
export function StatusNote({ status }: { status: "Concept" | "In progress" | "Shipped" }) {
  if (status === "Shipped") return null;
  return (
    <p className="mt-8 flex gap-3 rounded-xl border border-dashed border-line-strong p-4 text-sm leading-relaxed text-muted">
      <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
      <span>
        {status === "Concept"
          ? "This is a concept project: a design for how I would build this system. It hasn't been built or deployed, so there are no results or screenshots yet."
          : "This project is in progress. Details may change as it develops."}
      </span>
    </p>
  );
}

/** Source code / live demo links, or "coming soon" placeholders. */
export function ProjectLinks({ github, live }: { github?: string; live?: string }) {
  return (
    <ul className="mt-3 space-y-2 text-sm">
      <ProjectLink href={github} label="Source code" icon="github" />
      <ProjectLink href={live} label="Live demo" />
    </ul>
  );
}

function ProjectLink({ href, label, icon }: { href?: string; label: string; icon?: "github" }) {
  const Icon = icon === "github" ? GitHubIcon : ArrowUpRight;
  if (!href) {
    return (
      <li className="flex items-center gap-2 text-subtle">
        <Icon className="size-4" aria-hidden="true" />
        {label}: coming soon
      </li>
    );
  }
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink hover:text-accent">
        <Icon className="size-4" aria-hidden="true" />
        {label}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </li>
  );
}

type NavTarget = { href: string; name: string };

/** Previous/next cards plus the back link at the bottom of a detail page. */
export function DetailFooterNav({
  prev,
  next,
  back,
  label,
}: {
  prev: NavTarget;
  next: NavTarget;
  back: { href: string; label: string };
  label: string;
}) {
  return (
    <nav aria-label={label} className="border-t border-line">
      <div className="mx-auto grid w-full max-w-4xl gap-4 px-5 py-10 sm:grid-cols-2 sm:px-8">
        <Link href={prev.href} className="group rounded-xl border border-line p-5 transition-colors hover:border-accent">
          <span className="flex items-center gap-2 text-sm text-subtle">
            <ArrowLeft className="size-4" aria-hidden="true" /> Previous
          </span>
          <span className="mt-1 block font-display text-xl font-semibold group-hover:text-accent">{prev.name}</span>
        </Link>
        <Link href={next.href} className="group rounded-xl border border-line p-5 text-right transition-colors hover:border-accent">
          <span className="flex items-center justify-end gap-2 text-sm text-subtle">
            Next <ArrowRight className="size-4" aria-hidden="true" />
          </span>
          <span className="mt-1 block font-display text-xl font-semibold group-hover:text-accent">{next.name}</span>
        </Link>
      </div>
      <div className="mx-auto w-full max-w-4xl px-5 pb-12 text-sm sm:px-8">
        <Link href={back.href} className="inline-flex items-center gap-2 text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" /> {back.label}
        </Link>
        <span className="mx-3 text-line-strong" aria-hidden="true">/</span>
        <a href={`mailto:${site.email}`} className="text-muted hover:text-ink">
          {site.email}
        </a>
      </div>
    </nav>
  );
}

/** Pick the neighbours of item `index` in a list, wrapping around. */
export function neighbours<T>(list: T[], index: number) {
  return {
    prev: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}
