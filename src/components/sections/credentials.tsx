import { Section } from "@/components/ui/section";
import { certifications, education, recognition } from "@/content/credentials";
import type { Credential } from "@/content/types";

const groups: { title: string; items: Credential[] }[] = [
  { title: "Education", items: education },
  { title: "Certifications", items: certifications },
  { title: "Mentoring & teaching", items: recognition },
];

export function Credentials() {
  return (
    <Section id="credentials" label="Education" title="Education and certifications" tone="raised">
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        {groups.map(({ title, items }) => (
          <div key={title}>
            <h3 className="text-lg">{title}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {items.map((item) =>
                title === "Mentoring & teaching" ? (
                  <li key={`${item.title}-${item.issuer}`} className="py-3">
                    {item.title} at {item.issuer}.
                  </li>
                ) : (
                  <li key={`${item.title}-${item.issuer}`} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                    <div>
                      <p className="font-semibold leading-snug">{item.title}</p>
                      <p className="mt-0.5 text-sm text-muted">{item.issuer}</p>
                      {item.detail ? <p className="mt-1 text-sm text-subtle">{item.detail}</p> : null}
                    </div>
                    {item.period ? <p className="text-sm text-muted sm:text-right">{item.period}</p> : null}
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
