/**
 * Resume content, assembled from the website itself.
 *
 *   npm run resume        (runs this, then build-docx.mjs and build-pdf.py)
 *
 * Writes scripts/resume/resume.json. The two builders turn it into
 * public/resume/Himanshu-Gotra-Resume.docx and .pdf, laid out on the
 * reference template (section order, headings, fonts, spacing).
 *
 * Source of truth, nothing else:
 *   src/config/site.config.ts  name, role, email, phone, location, links,
 *                              years of experience, hero intro, skills,
 *                              FDE projects, résumé file paths
 *   src/content/experience.ts  employer, role, dates, highlights
 *   src/content/projects.ts    work-section concept projects
 *   src/content/credentials.ts education, certifications, mentoring
 *
 * The only wording written here is the condensed summary and the project
 * bullets, which restate facts from the project pages in resume form (action
 * verb first). If those pages change, update the bullets below too.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { experience as years, fdeProjects, hero, site, skills } from "../../src/config/site.config";
import { certifications, education, recognition } from "../../src/content/credentials";
import { roles } from "../../src/content/experience";
import { projects } from "../../src/content/projects";

const here = dirname(fileURLToPath(import.meta.url));
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/* ------------------------------------------------------------------ Summary
 * Based on the intro: hero.heading = "Engineer across AI, Web, and Cloud Systems"
 * and hero.body, plus the About facts. Years come from the config. */
const intro = hero.heading.replace("Engineer across", "").replace("Web, and Cloud Systems", "web and cloud systems").trim();
const summary =
  `${site.title} working across ${intro}, with ${years.label} of backend and full stack experience building ` +
  "enterprise applications, RESTful APIs, database optimisation and system integrations. Builds practical, reliable and " +
  "scalable solutions across product layers, from backend services and web apps to cloud deployments. Expanding into " +
  "forward deployed engineering and AI-powered applications.";

/* --------------------------------------------------------------- Experience */
const experience = roles
  .filter((r) => r.kind === "Full-time")
  .map((r) => ({
    organization: r.organization,
    role: r.title,
    location: r.location ?? "",
    period: r.period ?? "",
    bullets: r.highlights,
  }));

/* ----------------------------------------------------------------- Projects
 * All projects on the site are concepts (designed, not built), so every entry
 * is labelled "(Concept)" and no results are claimed. `challenge` is the
 * italic "Key challenge:" bullet, taken from each project's hard parts. */
type ResumeProject = { name: string; label: string; tech: string[]; bullets: string[]; challenge?: string };

const fdeContent: Record<string, Omit<ResumeProject, "name" | "label" | "tech">> = {
  docdrift: {
    bullets: [
      "Designed a GitHub App that maps docs to the code they describe: API endpoints and fields from the OpenAPI file, public functions, CLI flags, config settings and every code example.",
      "Planned a pull request check that detects changes customers can see, finds every affected doc and posts suggested edits, with one click to open a docs pull request.",
      "Planned nightly sandbox runs of the code examples in the docs that open an issue when an example breaks, turning the docs into a test suite.",
      "Limited AI to judging whether plain-language text is now wrong, drafting fixes and linking prose to code; change detection, exact references and example runs use fixed rules.",
    ],
    challenge:
      "keeping false flags low, since precision matters more than catching everything, and running examples safely with each customer's sandbox and test credentials.",
  },
  reprobot: {
    bullets: [
      "Designed a pipeline that matches a support ticket's email to the product user and gathers their Sentry errors, session replay, failed network calls and the latest deploy around the complaint.",
      "Planned AI-written bug reports with a summary, expected versus actual behaviour, steps to reproduce from the replay's clicks, and the likely cause from the stack trace and recent commits.",
      "Planned duplicate detection that adds \"+1 affected customer\" to a matching Linear issue, and a closing loop that tells support when the fix ships.",
    ],
    challenge:
      "every company tracks user identity differently, so matching a support email to sessions and errors is custom work per customer; replays and logs also need redaction and strict permissions.",
  },
};

const workContent: Record<string, Omit<ResumeProject, "name" | "label" | "tech">> = {
  commerceflow: {
    bullets: [
      "Designed a modular MVC application with separate catalogue, inventory, order and payment services behind one API.",
      "Planned Redis caching for hot catalogue reads and short-lived stock reservations, so two customers can't buy the last item.",
    ],
    challenge:
      "driving payment status from signature-verified Razorpay webhooks, processed idempotently so a repeated event can't double-confirm an order.",
  },
  agentconnect: {
    bullets: [
      "Designed an agent service that answers from an approved knowledge base and calls a small set of permissioned tools, such as order lookup and ticket creation.",
      "Planned escalation to a human agent with the full conversation and a summary when confidence is low or the customer asks.",
    ],
  },
  infrapulse: {
    bullets: [
      "Designed containerised collectors that push host and API metrics to one service for time-series storage and alert rules.",
      "Planned deployment events from the CI/CD pipeline so incidents can be lined up against recent releases.",
    ],
  },
};

const label = (status: string) => (status === "Shipped" ? "" : status === "In progress" ? "In progress" : "Concept");

const resumeProjects: ResumeProject[] = [
  ...fdeProjects.map((p) => ({
    name: `${p.name}: ${p.tagline.replace(/\.$/, "")}`,
    label: label(p.status),
    tech: p.connectsTo,
    ...(fdeContent[p.slug] ?? { bullets: [p.summary] }),
  })),
  ...projects.map((p) => ({
    name: `${p.name}: ${p.tagline.replace(/^./, (c) => c.toUpperCase())}`,
    label: label(p.status),
    tech: p.stack,
    ...(workContent[p.slug] ?? { bullets: [p.summary] }),
  })),
];

/* ----------------------------------------------------------------- Assemble */
const resume = {
  name: site.name,
  // Contact line, plain text, in reference order: email | phone | LinkedIn, then GitHub and location.
  contact: [
    { text: site.email, href: `mailto:${site.email}` },
    { text: site.phone, href: site.phoneHref },
    { text: bare(site.linkedin), href: site.linkedin },
    { text: bare(site.github), href: site.github },
    { text: site.location, href: "" },
  ],
  summary,
  skills: skills.map((c) => ({ label: c.title + (c.badge ? ` (${c.badge})` : ""), items: c.items.join(", ") })),
  experience,
  projects: resumeProjects,
  education: education.map((e) => ({ school: e.issuer, degree: e.title, period: e.period ?? "" })),
  recognition: [
    ...certifications.map((c) => ({ title: c.title, detail: c.issuer })),
    ...recognition.map((r) => ({
      title: `${r.title} at ${r.issuer}`,
      detail: r.detail ? r.detail.replace(/\.$/, "") : "",
    })),
  ],
  // Headings, in the reference's order. "Key Projects" drops the reference's
  // "& Technical Achievements" because every project here is a concept.
  headings: {
    summary: "Professional Summary",
    skills: "Technical Skills",
    experience: "Professional Experience",
    projects: "Key Projects",
    education: "Education",
    recognition: "Certifications & Recognition",
  },
  meta: { title: `${site.name} Resume`, subject: `Resume of ${site.name}, ${site.title}` },
  // Output files: public/<site.resume.path> and public/<site.resume.docxPath>.
  files: {
    pdf: join("public", site.resume.path.replace(/^\//, "")),
    docx: join("public", site.resume.docxPath.replace(/^\//, "")),
  },
};

const EM_DASH = String.fromCharCode(0x2014);
if (JSON.stringify(resume).includes(EM_DASH)) {
  throw new Error("An em dash found its way into the resume content. Replace it before generating.");
}

const out = join(here, "resume.json");
writeFileSync(out, JSON.stringify(resume, null, 2) + "\n");
console.log(`Resume data written to ${out}`);
