"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { useRef } from "react";

import { LinkButton } from "@/components/ui/button";
import { hero, site } from "@/config/site.config";
import { HeroCode } from "./hero-code";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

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

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <motion.p
            {...item(0)}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted shadow-soft"
          >
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            {site.location}
          </motion.p>

          <motion.h1
            {...item(1)}
            id="hero-title"
            className="font-display text-[clamp(2.75rem,5.6vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.04em] lg:whitespace-nowrap"
          >
            {site.name}
            <span className="sr-only">, {site.title}</span>
          </motion.h1>

          {/* Every role carries a "|" on its left. The row is shifted left by one
              separator's width and clipped, so a role that starts a line (the first
              one, or one that wrapped) has its "|" hidden. */}
          <motion.p {...item(2)} className="mt-5 overflow-hidden font-display text-lg font-medium text-accent sm:text-xl">
            <span className="-ml-6 flex flex-wrap gap-y-1">
              {hero.roles.map((role) => (
                <span
                  key={role}
                  className="relative whitespace-nowrap pl-6 before:absolute before:left-[0.55rem] before:text-line-strong before:content-['|']"
                >
                  {role}
                </span>
              ))}
            </span>
          </motion.p>

          <motion.p {...item(3)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {hero.body}
          </motion.p>

          <motion.div {...item(4)} className="mt-9 flex flex-wrap gap-3">
            <LinkButton href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowDown className="size-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </LinkButton>
          </motion.div>

          <motion.p {...item(5)} className="mt-10 border-t border-line pt-5 text-sm text-subtle">
            {hero.footnote}
          </motion.p>
        </div>

        <motion.div {...item(3)} className="min-w-0">
          <HeroCode />
        </motion.div>
      </div>
    </section>
  );
}
