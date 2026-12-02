import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink px-5 py-2.5 hover:brightness-110",
  secondary:
    "border border-line-strong bg-surface/60 px-5 py-2.5 text-ink hover:border-accent hover:text-accent",
  ghost: "px-3 py-2 text-muted hover:text-ink",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

/** Internal or same-page link styled as a button. */
export function LinkButton({ variant = "primary", className, children, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, className)} {...props}>
      {children}
    </Link>
  );
}

type AnchorButtonProps = ComponentProps<"a"> & { variant?: Variant };

/** External link, mailto/tel, or file download styled as a button. */
export function AnchorButton({ variant = "primary", className, children, ...props }: AnchorButtonProps) {
  const external = props.href?.startsWith("http");
  return (
    <a
      className={buttonClass(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
