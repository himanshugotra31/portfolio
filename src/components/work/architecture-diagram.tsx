import { Fragment } from "react";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

type Props = {
  architecture: Project["architecture"];
  name: string;
  size?: "card" | "page";
  className?: string;
};

/**
 * Draws a project's architecture as columns of layers joined by connectors.
 * Built from data in src/content/projects.ts, so concept projects get an honest
 * visual instead of fake screenshots.
 */
export function ArchitectureDiagram({ architecture, name, size = "card", className }: Props) {
  const page = size === "page";
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-soft",
        page ? "p-5 sm:p-8" : "p-4 sm:p-8 lg:py-12",
        className,
      )}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
      <div className="relative flex items-stretch">
        {architecture.map((layer, i) => (
          <Fragment key={layer.layer}>
            {i > 0 ? (
              <div aria-hidden="true" className="flex w-4 shrink-0 items-center sm:w-8">
                <div className="relative h-px w-full bg-accent/60">
                  <span className="absolute -right-px top-1/2 size-1.5 -translate-y-1/2 rotate-45 border-r border-t border-accent" />
                </div>
              </div>
            ) : null}
            <div className="flex min-w-0 flex-1 flex-col">
              <p className={cn("mb-2 truncate text-subtle", page ? "text-xs sm:text-sm" : "text-[0.6875rem] sm:text-xs")}>
                {layer.layer}
              </p>
              <ul className="flex flex-1 flex-col justify-center gap-1.5 sm:gap-2">
                {layer.nodes.map((node) => (
                  <li
                    key={node.label}
                    className={cn(
                      "truncate rounded-md border border-line bg-base text-center text-ink",
                      page ? "px-2 py-2 text-xs sm:px-3 sm:text-sm" : "px-1.5 py-1.5 text-[0.6875rem] sm:px-2 sm:py-2 sm:text-xs",
                    )}
                  >
                    {node.label}
                  </li>
                ))}
              </ul>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption className="sr-only">
        Architecture of {name}:{" "}
        {architecture.map((l) => `${l.layer} (${l.nodes.map((n) => n.label).join(", ")})`).join(", then ")}.
      </figcaption>
    </figure>
  );
}
