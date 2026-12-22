import Link from "next/link";

import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag";
import { fdeProjects } from "@/config/site.config";
import { fde } from "@/content/fde";

/**
 * FDE & AI section. Intro and topics come from src/content/fde.ts;
 * the project cards come from fdeProjects in src/config/site.config.ts.
 */
export function Fde() {
  return (
    <Section id="fde" label="FDE & AI" title={fde.heading} intro={fde.intro} tone="raised">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h3 id="fde-projects" className="text-lg font-semibold">
            {fde.projectsHeading}
          </h3>
          <p className="mt-2 max-w-[60ch] text-muted">{fde.projectsIntro}</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {fdeProjects.map((project) => (
              <li
                key={project.slug}
                className="group relative flex flex-col rounded-panel border border-line-strong bg-surface p-6 transition-colors hover:border-accent/60"
              >
                <StatusBadge status={project.status} className="self-start" />
                <p className="mt-4 font-display text-2xl font-semibold">{project.name}</p>
                <p className="mt-1 font-display text-lg text-muted">{project.tagline}</p>
                <p className="mt-3 leading-relaxed text-muted">
                  <RichText text={project.summary} />
                </p>
                <p className="mt-4 text-xs font-medium text-subtle">Connects to</p>
                <TagList items={project.connectsTo} className="mt-2 mb-5" />
                <Link
                  href={`/fde/${project.slug}`}
                  className="mt-auto inline-flex items-center gap-2 self-start rounded-panel border border-line-strong px-5 py-2.5 text-sm font-semibold transition-colors after:absolute after:inset-0 after:rounded-panel after:content-[''] hover:border-accent hover:text-accent"
                >
                  Read more<span className="sr-only">: {project.name}</span>
                  <span aria-hidden="true">&rarr;</span>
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
