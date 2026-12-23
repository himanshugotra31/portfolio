import Image from "next/image";

import { AnchorButton, LinkButton } from "@/components/ui/button";
import { hero, site } from "@/config/site.config";

/**
 * The first screen: who this is, what he builds, where he works now, and the
 * two ways onward (projects, contact). The entrance is a single CSS fade
 * (.hero-in in globals.css) that only runs when the visitor allows motion, so
 * the text is visible with scripts off.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="-mt-16 pt-16">
      <div className="mx-auto grid w-full max-w-[88rem] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:py-16">
        <div>
          <h1
            id="hero-title"
            className="hero-in text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.04em]"
          >
            {site.name}
            <span className="sr-only">, {site.title}</span>
          </h1>
          <p className="hero-in mt-5 text-xl font-semibold text-accent sm:text-2xl" style={{ animationDelay: "80ms" }}>
            {site.title}. {hero.motto}
          </p>

          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "160ms" }}>
            {hero.body}
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "240ms" }}>
            <AnchorButton href={site.resume.path} download={site.resume.downloadName}>
              Download resume (PDF)
            </AnchorButton>
            <LinkButton href={hero.primaryCta.href} variant="secondary">
              {hero.primaryCta.label}
            </LinkButton>
            <a href={hero.secondaryCta.href} className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
              {hero.secondaryCta.label}
            </a>
          </div>

          <p className="hero-in mt-8 border-t border-line pt-5 text-sm text-subtle" style={{ animationDelay: "320ms" }}>
            {hero.footnote}
          </p>
        </div>

        <div className="hero-in mx-auto w-full max-w-sm lg:max-w-none" style={{ animationDelay: "160ms" }}>
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            width={site.photo.width}
            height={site.photo.height}
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
            className="rounded-panel aspect-square h-auto w-full bg-raised object-cover object-top shadow-soft"
            priority
          />
        </div>
      </div>
    </section>
  );
}
