import type { ProjectStatus } from "@/content/types";
import { cn } from "@/lib/utils";

const labels: Record<ProjectStatus, string> = {
  Concept: "Concept project",
  "In progress": "In progress",
  Shipped: "Shipped",
};

/** Makes it obvious which work is a concept or demo and which is shipped. */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none",
        status === "Shipped"
          ? "border-accent/40 bg-accent-soft text-accent"
          : "border-dashed border-line-strong text-muted",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          status === "Shipped" ? "bg-accent" : "bg-subtle",
        )}
      />
      {labels[status]}
    </span>
  );
}
