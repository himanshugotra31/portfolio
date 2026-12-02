import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag";
import { fdeProjects } from "@/config/site.config";
import { fde } from "@/content/fde";

/**
 * FDE & AI section. Approach and topics come from src/content/fde.ts;
 * the project cards come from fdeProjects in src/config/site.config.ts.
 */
export function Fde() {
  return (
    <Section id="fde" label="FDE & AI" title={fde.heading} intro={fde.intro} tone="raised">
      <h3 className="text-lg font-semibold">How I approach a problem</h3>
      <ol className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {fde.approach.map((step, i) => (
          <li key={step.title} className="relative bg-base p-6">
            <span className="font-display text-sm font-semibold text-accent">Step {i + 1}</span>
            <p className="mt-3 font-display text-xl font-medium leading-snug">{step.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h3 id="fde-projects" className="text-lg font-semibold">
            {fde.projectsHeading}
          </h3>
          <p className="mt-2 max-w-[60ch] text-muted">{fde.projectsIntro}</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {fdeProjects.map((project) => (
              <li
                key={project.slug}
                className="group relative flex flex-col rounded-2xl border border-line-strong bg-surface p-6 shadow-soft transition-colors hover:border-accent/60"
              >
                <StatusBadge status={project.status} className="self-start" />
                <p className="mt-4 font-display text-2xl font-semibold">{project.name}</p>
                <p className="mt-1 font-display text-lg text-muted">{project.tagline}</p>
                <p className="mt-3 leading-relaxed text-muted">
                  <RichText text={project.summary} />
                </p>
                <p className="mt-5 text-xs font-medium text-subtle">Connects to</p>
                <TagList items={project.connectsTo} className="mt-2 mb-6" />
                <Link
                  href={`/fde/${project.slug}`}
                  className="mt-auto inline-flex items-center gap-2 self-start rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:border-accent hover:text-accent"
                >
                  Read more<span className="sr-only">: {project.name}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-labelledby="exploring-title" className="lg:pt-1">
          <h3 id="exploring-title" className="text-lg font-semibold">
            Currently exploring
          </h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {fde.exploring.map((topic) => (
              <li key={topic} className="py-3 text-muted">
                {topic}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
