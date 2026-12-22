import type { ProjectStatus } from "@/content/types";
import { cn } from "@/lib/utils";

const labels: Record<ProjectStatus, string> = {
  Concept: "Concept project",
  "In progress": "In progress",
  Shipped: "Shipped",
};

/** Makes it obvious which work is a concept or demo and which is shipped. Plain text, no badge. */
export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={cn("text-sm font-semibold", status === "Shipped" ? "text-accent" : "text-muted", className)}>
      {labels[status]}
    </span>
  );
}
