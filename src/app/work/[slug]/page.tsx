import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag";
import { ArchitectureDiagram } from "@/components/work/architecture-diagram";
import {
  BulletList,
  DetailFooterNav,
  ProjectLinks,
  StatusNote,
  WriteupBlock,
  neighbours,
} from "@/components/work/detail-parts";
import { getProject, projects } from "@/content/projects";
import { shareImage } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name}: ${project.tagline}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
      images: [shareImage],
    },
    twitter: { card: "summary", title, description: project.summary, images: [shareImage.url] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = neighbours(projects, projects.findIndex((p) => p.slug === project.slug));
  const isConcept = project.status !== "Shipped";

  return (
    <div id="top">
      <Header variant="detail" back={{ href: "/#work", label: "All projects" }} />
      <main id="main">
        <article className="mx-auto w-full max-w-4xl px-5 pb-20 pt-12 sm:px-8 sm:pt-20">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm text-subtle">
              <span>
                {project.year}, {project.category}
              </span>
              <StatusBadge status={project.status} />
            </div>
            <h1 className="mt-5 text-5xl font-bold tracking-[-0.035em] sm:text-7xl">{project.name}</h1>
            <p className="mt-3 font-display text-2xl text-muted">{project.tagline}</p>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">{project.summary}</p>
            <StatusNote status={project.status} />
          </header>

          <ArchitectureDiagram
            architecture={project.architecture}
            name={project.name}
            size="page"
            className="mt-12"
          />

          {project.screenshots?.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <Image
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 896px) 420px, 100vw"
                  className="h-auto w-full rounded-panel border border-line"
                />
              ))}
            </div>
          ) : null}

          <div className="mt-16 grid gap-12 md:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="space-y-12">
              <WriteupBlock title="The problem">
                <p>{project.problem}</p>
              </WriteupBlock>
              <WriteupBlock title={isConcept ? "Proposed solution" : "The solution"}>
                <p>{project.solution}</p>
              </WriteupBlock>
              <WriteupBlock title="Key features">
                <BulletList items={project.features} />
              </WriteupBlock>
              <WriteupBlock title="Architecture">
                <BulletList items={project.architectureNotes} tone="muted" />
              </WriteupBlock>
            </div>

            <aside className="space-y-8 md:border-l md:border-line md:pl-8">
              <div>
                <h2 className="text-sm font-semibold text-subtle">{isConcept ? "Proposed stack" : "Built with"}</h2>
                <TagList items={project.stack} className="mt-3" />
              </div>
              {project.links.github || project.links.live ? (
                <div>
                  <h2 className="text-sm font-semibold text-subtle">Links</h2>
                  <ProjectLinks github={project.links.github} live={project.links.live} />
                </div>
              ) : null}
            </aside>
          </div>
        </article>

        <DetailFooterNav
          label="More work"
          prev={{ href: `/work/${prev.slug}`, name: prev.name }}
          next={{ href: `/work/${next.slug}`, name: next.name }}
          back={{ href: "/#work", label: "Back to all projects" }}
        />
      </main>
      <Footer onHome={false} />
    </div>
  );
}
