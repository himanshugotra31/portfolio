"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import { nav, site } from "@/config/site.config";
import { cn } from "@/lib/utils";

type HeaderProps = {
  /** "home" shows section links; "detail" shows a back link (used on /work and /fde pages). */
  variant?: "home" | "detail";
  /** Back link for the detail variant. */
  back?: { href: string; label: string };
};

export function Header({ variant = "home", back = { href: "/", label: "Home" } }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(variant === "home" ? nav.map((n) => n.href.slice(1)) : []);
  const menuButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus into the drawer.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const trigger = menuButton.current;
    root.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const homeHref = (hash: string) => (variant === "home" ? hash : `/${hash}`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-line bg-base/85 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href={variant === "home" ? "#top" : "/"}
          aria-label={`${site.name}, back to top`}
          className="grid size-10 place-items-center rounded-lg border border-line-strong font-display text-sm font-bold tracking-tight transition-colors hover:border-accent hover:text-accent"
        >
          {site.initials}
        </Link>

        {variant === "home" ? (
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative block rounded-full px-3 py-2 text-sm transition-colors",
                        isActive ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3 bottom-1 mx-auto block h-px bg-accent transition-all duration-300",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : (
          <Link
            href={back.href}
            className="mr-auto ml-2 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {back.label}
          </Link>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.resume.path}
            download={site.resume.downloadName}
            className="hidden items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            Résumé
            <ArrowDownToLine className="size-4" aria-hidden="true" />
          </a>
          {variant === "home" ? (
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full border border-line-strong lg:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-50 bg-black/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="drawer"
              ref={drawer}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col border-l border-line bg-base px-6 pb-8 pt-4 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex h-12 items-center justify-end">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center rounded-full border border-line-strong"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Sections" className="mt-6">
                <ul className="space-y-1">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={homeHref(item.href)}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "block rounded-lg px-3 py-3 font-display text-2xl font-medium transition-colors",
                          active === item.href.slice(1) ? "text-accent" : "text-ink hover:text-accent",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto space-y-3 border-t border-line pt-6 text-sm">
                <a
                  href={site.resume.path}
                  download={site.resume.downloadName}
                  className="flex items-center justify-between rounded-lg border border-line-strong px-4 py-3 font-medium"
                >
                  Download résumé
                  <ArrowDownToLine className="size-4" aria-hidden="true" />
                </a>
                <a href={`mailto:${site.email}`} className="block break-all px-1 text-muted hover:text-ink">
                  {site.email}
                </a>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

/** Tracks which section is currently in the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!key) return;
    const elements = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);

  return active;
}
