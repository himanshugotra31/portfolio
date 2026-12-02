import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/utils";

/**
 * Numbered flow for "How it works": each step is a numbered node on a
 * vertical line, so the sequence reads as a pipeline.
 */
export function FlowSteps({
  steps,
  className,
}: {
  steps: { title: string; detail: string }[];
  className?: string;
}) {
  return (
    <ol className={cn("relative", className)}>
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-4 pb-7 last:pb-0">
            {!last ? (
              <span aria-hidden="true" className="absolute left-[1.125rem] top-9 bottom-0 w-px -translate-x-1/2 bg-line-strong" />
            ) : null}
            <span
              aria-hidden="true"
              className="relative z-10 grid size-9 place-items-center rounded-full border border-accent/50 bg-base font-display text-sm font-semibold text-accent"
            >
              {i + 1}
            </span>
            <div className="pt-1.5">
              <h3 className="font-semibold text-ink">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-muted">
                <RichText text={step.detail} />
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
