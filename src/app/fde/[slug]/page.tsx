import { Bot, Cog } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RichText } from "@/components/ui/rich-text";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag";
import {
  BulletList,
  DetailFooterNav,
  ProjectLinks,
  StatusNote,
  WriteupBlock,
  neighbours,
} from "@/components/work/detail-parts";
import { FlowSteps } from "@/components/work/flow-steps";
import { fdeProjects, getFdeProject } from "@/config/site.config";
import { shareImage } from "@/lib/seo";

/**
 * "Read more" page for a forward deployed engineering project.
 * Content comes from fdeProjects in src/config/site.config.ts; layout and
 * navigation are shared with /work/<slug> (see components/work/detail-parts.tsx).
 */

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return fdeProjects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getFdeProject(slug);
  if (!project) return {};
  const title = `${project.name}: ${project.tagline.replace(/\.$/, "")}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/fde/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      url: `/fde/${project.slug}`,
      type: "article",
      images: [shareImage],
    },
    twitter: { card: "summary", title, description: project.summary, images: [shareImage.url] },
  };
}

export default async function FdeProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getFdeProject(slug);
  if (!project) notFound();

  const { prev, next } = neighbours(fdeProjects, fdeProjects.findIndex((p) => p.slug === project.slug));

  return (
    <div id="top">
      <Header variant="detail" back={{ href: "/#fde", label: "FDE projects" }} />
      <main id="main">
        <article className="mx-auto w-full max-w-4xl px-5 pb-20 pt-12 sm:px-8 sm:pt-20">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm text-subtle">
              <span>Forward deployed engineering</span>
              <StatusBadge status={project.status} />
            </div>
            <h1 className="mt-5 text-5xl font-bold tracking-[-0.035em] sm:text-7xl">{project.name}</h1>
            <p className="mt-3 font-display text-2xl text-muted">{project.tagline}</p>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">{project.summary}</p>
            <StatusNote status={project.status} />
          </header>

          <div className="mt-16 grid gap-12 md:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="min-w-0 space-y-14">
              <WriteupBlock title="The problem">
                <div className="space-y-4">
                  <p>
                    <RichText text={project.problem.intro} />
                  </p>
                  {project.problem.points?.length ? (
                    <BulletList items={project.problem.points.map((t) => <RichText key={t} text={t} />)} />
                  ) : null}
                  {project.problem.closing?.map((t) => (
                    <p key={t.slice(0, 32)}>
                      <RichText text={t} />
                    </p>
                  ))}
                </div>
              </WriteupBlock>

              <section aria-labelledby="how-it-works">
                <h2 id="how-it-works" className="text-2xl font-semibold">
                  How it works
                </h2>
                <FlowSteps steps={project.howItWorks} className="mt-6" />
              </section>

              <section aria-labelledby="ai-split">
                <h2 id="ai-split" className="text-2xl font-semibold">
                  Where AI is used, and where it isn&apos;t
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-surface p-5">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <Cog className="size-4 text-muted" aria-hidden="true" />
                      Fixed rules, no AI
                    </h3>
                    <div className="mt-4 text-muted">
                      <BulletList items={project.aiSplit.rules.map((t) => <RichText key={t} text={t} />)} tone="muted" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-accent/40 bg-accent-soft p-5">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <Bot className="size-4 text-accent" aria-hidden="true" />
                      AI
                    </h3>
                    <div className="mt-4 text-muted">
                      <BulletList items={project.aiSplit.ai.map((t) => <RichText key={t} text={t} />)} />
                    </div>
                  </div>
                </div>
              </section>

              <WriteupBlock title="What the customer gets">
                <p>
                  <RichText text={project.customerGets} />
                </p>
              </WriteupBlock>

              <WriteupBlock title="The hard parts">
                <BulletList
                  items={project.hardParts.map((part) => (
                    <span key={part.detail.slice(0, 24)}>
                      {part.title ? <strong className="font-semibold text-ink">{part.title}. </strong> : null}
                      <RichText text={part.detail} />
                    </span>
                  ))}
                />
              </WriteupBlock>
            </div>

            <aside className="space-y-8 md:border-l md:border-line md:pl-8">
              <div>
                <h2 className="text-sm font-semibold text-subtle">Connects to</h2>
                <TagList items={project.connectsTo} className="mt-3" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-subtle">Links</h2>
                <ProjectLinks github={project.links?.github} live={project.links?.live} />
              </div>
            </aside>
          </div>
        </article>

        <DetailFooterNav
          label="More FDE projects"
          prev={{ href: `/fde/${prev.slug}`, name: prev.name }}
          next={{ href: `/fde/${next.slug}`, name: next.name }}
          back={{ href: "/#fde", label: "Back to FDE projects" }}
        />
      </main>
      <Footer onHome={false} />
    </div>
  );
}
