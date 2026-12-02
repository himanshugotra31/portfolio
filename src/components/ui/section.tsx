import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "base" | "raised";
};

/**
 * Page section with a consistent header: a small label (the nav name, so
 * visitors can see where they are) and a heading.
 */
export function Section({ id, label, title, intro, children, className, tone = "base" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "border-t border-line py-20 sm:py-28",
        tone === "raised" && "bg-surface/40",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-4 flex items-center gap-3 text-sm font-medium text-accent">
            {label}
            <span aria-hidden="true" className="h-px w-16 bg-line-strong" />
          </p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-[2.5rem]">
            {title}
          </h2>
          {intro ? <div className="mt-5 text-lg leading-relaxed text-muted">{intro}</div> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
