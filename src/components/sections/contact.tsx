import { ArrowDownToLine, ArrowUpRight, FileText, Mail, Phone } from "lucide-react";

import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/config/site.config";
import { ContactForm } from "./contact-form";

export function Contact() {
  type ContactLink = {
    label: string;
    href: string;
    icon: typeof ArrowDownToLine | typeof LinkedInIcon;
    external?: boolean;
    download?: string;
    title?: string;
  };
  const links: ContactLink[] = [
    { label: "LinkedIn", href: site.linkedin, icon: LinkedInIcon, external: true },
    { label: "GitHub", href: site.github, icon: GitHubIcon, external: true },
    { label: "Résumé", href: site.resume.path, icon: ArrowDownToLine, download: site.resume.downloadName, title: "Download résumé (PDF)" },
    // Editable Word copy, shown only when site.resume.docxPath is set.
    ...(site.resume.docxPath
      ? [
          {
            label: "Résumé (Word)",
            href: site.resume.docxPath,
            icon: FileText,
            download: site.resume.docxDownloadName,
            title: "Download résumé (Word)",
          },
        ]
      : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 -z-10 size-[36rem] rounded-full opacity-80 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow), transparent 65%)" }}
      />
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <p className="mb-4 flex items-center gap-3 text-sm font-medium text-accent">
            Contact
            <span aria-hidden="true" className="h-px w-16 bg-line-strong" />
          </p>
          <h2 id="contact-title" className="text-5xl font-semibold leading-[0.95] sm:text-6xl">
            Have a problem worth solving?
          </h2>
          <p className="mt-6 max-w-[45ch] text-lg leading-relaxed text-muted">
            I&apos;m open to full stack and forward deployed engineering roles, and to conversations about
            integrations and AI workflows. Email is the quickest way to reach me.
          </p>

          <ul className="mt-10 space-y-4">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-3 break-all font-display text-xl font-medium sm:text-2xl"
              >
                <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="border-b border-accent/60 pb-0.5 transition-colors group-hover:border-accent group-hover:text-accent">
                  {site.email}
                </span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 text-lg text-muted hover:text-ink">
                <Phone className="size-5 shrink-0 text-accent" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
          </ul>

          <ul className="mt-10 flex flex-wrap gap-3">
            {links.map(({ label, href, icon: Icon, external, download, title }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(download ? { download } : {})}
                  title={title}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                  {external ? <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" /> : null}
                  {external ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
