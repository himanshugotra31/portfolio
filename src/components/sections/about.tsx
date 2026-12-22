import { Section } from "@/components/ui/section";
import { stats } from "@/config/site.config";
import { about, focusAreas } from "@/content/profile";

export function About() {
  return (
    <Section id="about" label="About" title={about.heading} intro={about.lead}>
      <div className="max-w-[65ch] space-y-4 text-muted">
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <dl className="mt-8 grid border-y border-line text-sm sm:grid-cols-2">
        {stats.map((fact) => (
          <div key={fact.label} className="border-b border-line py-3 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 sm:odd:pr-6">
            <dt className="text-subtle">{fact.label}</dt>
            <dd className="mt-0.5 font-medium text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-10 text-xl">What I work on</h3>
      <p className="mt-3 max-w-[65ch] text-muted">{focusAreas.map((area) => area.title).join(", ")}.</p>
    </Section>
  );
}
