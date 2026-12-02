import Image from "next/image";

import { Section } from "@/components/ui/section";
import { site, stats } from "@/config/site.config";
import { about, focusAreas } from "@/content/profile";

export function About() {
  return (
    <Section id="about" label="About" title={about.heading}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-raised shadow-soft">
            <Image
              src={site.photo.src}
              alt={site.photo.alt}
              width={site.photo.width}
              height={site.photo.height}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 90vw"
              className="aspect-square h-auto w-full object-cover object-top"
              priority={false}
            />
          </div>
          <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
            {stats.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 py-3">
                <dt className="text-subtle">{fact.label}</dt>
                <dd className="text-right text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="font-display text-2xl font-medium leading-snug sm:text-[1.75rem]">{about.lead}</p>
          <div className="mt-6 max-w-[65ch] space-y-4 text-muted">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <h3 className="mt-12 text-lg font-semibold">What I work on</h3>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {focusAreas.map((area) => (
              <li key={area.title} className="bg-base p-5">
                <p className="font-medium text-ink">{area.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{area.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
