import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Section } from "@/components/ui/section";
import { certifications, education, recognition } from "@/content/credentials";
import type { Credential } from "@/content/types";

const columns: { title: string; icon: LucideIcon; items: Credential[] }[] = [
  { title: "Education", icon: GraduationCap, items: education },
  { title: "Certifications", icon: BadgeCheck, items: certifications },
  { title: "Mentoring & teaching", icon: Award, items: recognition },
];

export function Credentials() {
  return (
    <Section id="credentials" label="Credentials" title="Education and certifications">
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        {columns.map(({ title, icon: Icon, items }) => (
          <div key={title}>
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Icon className="size-5 text-accent" aria-hidden="true" />
              {title}
            </h3>
            <ul className="mt-5 space-y-5 border-t border-line pt-5">
              {items.map((item) => (
                <li key={`${item.title}-${item.issuer}`}>
                  <p className="font-medium leading-snug">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted">
                    {item.issuer}
                    {item.period ? `, ${item.period}` : ""}
                  </p>
                  {item.detail ? <p className="mt-1 text-sm text-subtle">{item.detail}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
