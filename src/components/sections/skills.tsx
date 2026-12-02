import { Section } from "@/components/ui/section";
import { skills } from "@/config/site.config";
import { cn } from "@/lib/utils";

/**
 * Renders one row per category in `skills` (src/config/site.config.ts).
 * Adding items, categories or badges there needs no change here.
 */
export function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title="What I build with"
      intro="Grouped by the kind of problem they solve."
      tone="raised"
    >
      <div className="divide-y divide-line border-y border-line">
        {skills.map((category) => {
          const badged = Boolean(category.badge);
          return (
            <div key={category.title} className="grid gap-4 py-7 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-10">
              <div>
                <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
                  {category.title}
                  {badged ? (
                    <span className="rounded-full border border-dashed border-line-strong px-2 py-0.5 font-sans text-xs font-medium tracking-normal text-muted">
                      {category.badge}
                    </span>
                  ) : null}
                </h3>
                <p className="mt-1 text-sm text-subtle">{category.description}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-sm",
                      badged ? "border-dashed border-line-strong text-muted" : "border-line bg-base text-ink",
                    )}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
