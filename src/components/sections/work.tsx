import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag";
import { ArchitectureDiagram } from "@/components/work/architecture-diagram";
import { GitHubActivity } from "@/components/work/github-activity";
import { projects } from "@/content/projects";
import { site } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function Work() {
  const allConcepts = projects.every((p) => p.status === "Concept");
  return (
    <Section
      id="work"
      label="Work"
      title="Selected work"
      intro={
        allConcepts
          ? "These are concept projects: designs for systems in the areas I work in, written up as I would plan them. They are not shipped products, and each one says so."
          : undefined
      }
    >
      <ol className="space-y-20 sm:space-y-28">
        {projects.map((project, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={project.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Link
                href={`/work/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className={cn(
                  "block transition-transform duration-300 ease-out hover:-translate-y-1",
                  flip && "lg:order-2",
                )}
              >
                <ArchitectureDiagram architecture={project.architecture} name={project.name} />
              </Link>

              <div className={cn(flip && "lg:order-1")}>
                <div className="flex flex-wrap items-center gap-3 text-sm text-subtle">
                  <span>
                    {project.year}, {project.category}
                  </span>
                  <StatusBadge status={project.status} />
                </div>
                <h3 className="mt-4 text-4xl font-semibold sm:text-5xl">{project.name}</h3>
                <p className="mt-2 font-display text-xl text-muted">{project.tagline}</p>
                <p className="mt-5 max-w-[60ch] leading-relaxed text-muted">{project.summary}</p>
                <TagList items={project.stack} className="mt-6" />
                <Link
                  href={`/work/${project.slug}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  Read the write-up<span className="sr-only">: {project.name}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>

      {site.features.showGithub ? (
        <div className="mt-24">
          <GitHubActivity username={site.githubUsername} />
        </div>
      ) : null}
    </Section>
  );
}
