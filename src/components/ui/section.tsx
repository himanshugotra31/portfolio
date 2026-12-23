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
 * visitors can see where they are) and a heading, with the content below.
 */
export function Section({ id, label, title, intro, children, className, tone = "base" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("border-t border-line py-14 sm:py-20", tone === "raised" && "bg-surface/40", className)}
    >
      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8">
        <header className="mb-8 max-w-2xl sm:mb-10">
          <p className="mb-3 text-sm font-semibold text-accent">{label}</p>
          <h2 id={`${id}-title`} className="text-3xl tracking-[-0.02em] sm:text-[2.5rem]">
            {title}
          </h2>
          {intro ? <div className="mt-4 text-lg leading-relaxed text-muted">{intro}</div> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
