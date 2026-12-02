"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { useRef } from "react";

import { LinkButton } from "@/components/ui/button";
import { hero, site } from "@/config/site.config";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [first, ...rest] = site.name.split(" ");

  // A faint light follows the pointer across the grid (desktop pointers only).
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  // One orchestrated load sequence; nothing else on the page animates on its own.
  // With reduced motion the same props resolve instantly, so server and client markup match.
  const item = (i: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: reduce
      ? { duration: 0 }
      : { duration: 0.8, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 overflow-hidden pt-16"
      style={{ "--x": "70%", "--y": "30%" } as React.CSSProperties}
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(520px circle at var(--x) var(--y), var(--glow), transparent 70%)" }}
      />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
        <motion.p {...item(0)} className="mb-8 flex items-center gap-3 text-sm text-muted">
          <MapPin className="size-4 text-accent" aria-hidden="true" />
          {site.location}
          <span aria-hidden="true" className="h-px w-24 bg-line-strong sm:w-48" />
        </motion.p>

        <h1 id="hero-title" className="font-display font-bold leading-[0.88] tracking-[-0.045em]">
          <motion.span {...item(1)} className="block text-[clamp(3.5rem,13vw,10.5rem)]">
            {first}
          </motion.span>
          <motion.span {...item(2)} className="block text-[clamp(3.5rem,13vw,10.5rem)] text-muted/80">
            {rest.join(" ")}
          </motion.span>
          <span className="sr-only">, {site.title}</span>
        </h1>

        <motion.div {...item(3)} className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h2 className="mb-4 max-w-3xl font-display text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-[2rem]">
              {hero.heading}
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">{hero.body}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <LinkButton href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowDown className="size-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </LinkButton>
          </div>
        </motion.div>

        <motion.p {...item(4)} className="mt-14 border-t border-line pt-5 text-sm text-subtle">
          {hero.footnote}
        </motion.p>
      </div>
    </section>
  );
}
