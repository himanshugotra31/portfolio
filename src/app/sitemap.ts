import type { MetadataRoute } from "next";

import { fdeProjects } from "@/config/site.config";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/utils";

/** /sitemap.xml: the home page, every /work page and every /fde page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  });
  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => page(`/work/${p.slug}`)),
    ...fdeProjects.map((p) => page(`/fde/${p.slug}`)),
  ];
}
