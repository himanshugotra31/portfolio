"use client";

import { motion, useReducedMotion } from "framer-motion";

import { experience, site } from "@/config/site.config";

/**
 * The editor-style code card on the right of the hero. It is always dark, in both
 * site themes, so it reads as a code editor. The snippet is hand-highlighted:
 * each line is a list of [text, token kind] pairs.
 */

type Kind = "kw" | "str" | "fn" | "cls" | "cm" | "dec" | "op" | "txt";
type Line = [string, Kind][];

const colors: Record<Kind, string> = {
  kw: "#c792ea", // keywords
  str: "#c3e88d", // strings
  fn: "#82aaff", // function names and calls
  cls: "#ffcb6b", // classes and types
  cm: "#6f7f91", // comments
  dec: "#f78c6c", // decorators
  op: "#89ddff", // operators
  txt: "#d6deeb", // everything else
};

const q = (s: string) => `"${s}"`;

const code: Line[] = [
  [["from ", "kw"], ["dataclasses ", "txt"], ["import ", "kw"], ["dataclass, field", "txt"]],
  [],
  [["@dataclass", "dec"]],
  [["class ", "kw"], ["Engineer", "cls"], [":", "txt"]],
  [["    name: ", "txt"], ["str ", "cls"], ["= ", "op"], [q(site.name), "str"]],
  [["    role: ", "txt"], ["str ", "cls"], ["= ", "op"], [q(site.title), "str"]],
  [["    based_in: ", "txt"], ["str ", "cls"], ["= ", "op"], [q(site.location), "str"]],
  [["    experience ", "txt"], ["= ", "op"], [q(experience.label), "str"]],
  [["    stack: ", "txt"], ["list", "cls"], ["[", "txt"], ["str", "cls"], ["] ", "txt"], ["= ", "op"], ["field", "fn"], ["(default_factory", "txt"], ["=", "op"], ["lambda", "kw"], [": [", "txt"]],
  [["        ", "txt"], [q("PHP"), "str"], [", ", "txt"], [q("Java"), "str"], [", ", "txt"], [q("Spring Boot"), "str"], [", ", "txt"], [q("MySQL"), "str"], [", ", "txt"], [q("AWS"), "str"], [",", "txt"]],
  [["    ])", "txt"]],
  [["    exploring ", "txt"], ["= ", "op"], ["(", "txt"], [q("LLM agents"), "str"], [", ", "txt"], [q("agentic workflows"), "str"], [")", "txt"]],
  [],
  [["    def ", "kw"], ["build", "fn"], ["(self, problem: ", "txt"], ["str", "cls"], [") ", "txt"], ["-> ", "op"], ["str", "cls"], [":", "txt"]],
  [["        # understand → design → ship → iterate", "cm"]],
  [["        spec ", "txt"], ["= ", "op"], ["self.", "txt"], ["discover", "fn"], ["(problem)", "txt"]],
  [["        return ", "kw"], ["self.", "txt"], ["ship", "fn"], ["(self.", "txt"], ["design", "fn"], ["(spec))", "txt"]],
  [],
  [["me ", "txt"], ["= ", "op"], ["Engineer", "cls"], ["()", "txt"]],
  [["me.", "txt"], ["build", "fn"], ["(", "txt"], [q("your next idea"), "str"], [")  ", "txt"], ["# → reliable, scalable", "cm"]],
];

export function HeroCode() {
  const reduce = useReducedMotion();

  return (
    <div
      className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-[0_24px_60px_-20px_rgba(13,17,23,0.55)]"
      aria-label={`Python snippet describing ${site.name}`}
      role="figure"
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="truncate font-mono text-xs text-[#8b98a5]">~/portfolio/engineer.py</span>
      </div>

      {/* Code */}
      <pre className="overflow-x-auto py-4 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        <code>
          {code.map((line, i) => (
            <motion.span
              key={i}
              className="flex"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, delay: 0.5 + i * 0.045 }}
            >
              <span aria-hidden="true" className="w-10 shrink-0 select-none pr-4 text-right text-[#3d4a57]">
                {i + 1}
              </span>
              <span className="whitespace-pre pr-5">
                {line.length === 0
                  ? " "
                  : line.map(([text, kind], j) => (
                      <span
                        key={j}
                        style={{ color: colors[kind] }}
                        className={kind === "cm" ? "italic" : undefined}
                      >
                        {text}
                      </span>
                    ))}
                {i === code.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-[#82aaff] motion-safe:animate-pulse"
                  />
                )}
              </span>
            </motion.span>
          ))}
        </code>
      </pre>

      {/* Status bar */}
      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-2.5 font-mono text-xs">
        <span className="flex items-center gap-2 text-[#8b98a5]">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#28c840]" />
          $ python engineer.py
        </span>
        <span className="text-[#89ddff]">→ ready to build</span>
      </div>
    </div>
  );
}
