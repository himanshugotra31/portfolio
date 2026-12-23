
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { site } from "@/config/site.config";
import { ContactForm } from "./contact-form";

export function Contact() {
  type ContactLink = {
    label: string;
    href: string;
    icon?: typeof LinkedInIcon;
    external?: boolean;
    download?: string;
    title?: string;
  };
  const links: ContactLink[] = [
    { label: "LinkedIn", href: site.linkedin, icon: LinkedInIcon, external: true },
    { label: "GitHub", href: site.github, icon: GitHubIcon, external: true },
    { label: "Resume (PDF)", href: site.resume.path, download: site.resume.downloadName, title: "Download resume (PDF)" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-14 sm:py-20">
      <div className="mx-auto grid w-full max-w-[88rem] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
        <div>
          <h2 id="contact-title" className="text-[2.5rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.25rem]">
            Contact
          </h2>
          <p className="mt-6 max-w-[45ch] text-lg leading-relaxed text-muted">
            I&apos;m open to full stack and forward deployed engineering roles, and to conversations about
            integrations and AI workflows. Email is the quickest way to reach me.
          </p>

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-3 break-all font-display text-xl font-bold sm:text-2xl"
              >
                <span className="transition-colors group-hover:text-accent">
                  {site.email}
                </span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 text-lg text-muted hover:text-ink">
                {site.phone}
              </a>
            </li>
          </ul>

          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map(({ label, href, icon: Icon, external, download, title }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(download ? { download } : {})}
                  title={title}
                  className="inline-flex items-center gap-2 rounded-panel border border-line-strong px-4 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  {Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
                  {label}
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
