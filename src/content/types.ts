// Shared content types. Text on the site comes from src/config/site.config.ts
// and the files in src/content/, so updating the portfolio means editing data, not components.

export type NavItem = { label: string; href: string };

/** One row in the Skills section. Defined in src/config/site.config.ts. */
export type SkillCategory = {
  title: string;
  /** One line under the title. */
  description: string;
  items: string[];
  /** Optional label next to the title, e.g. "Learning". Badged rows use dashed skill outlines. */
  badge?: string;
};

/** A label/value row in the About stats list. */
export type Stat = { label: string; value: string };

export type FocusArea = { title: string; description: string };

export type Role = {
  id: string; // used in the URL hash, e.g. #role-quadrafort
  organization: string;
  title: string;
  /** Shown in the list. Leave undefined rather than guessing dates. */
  period?: string;
  location?: string;
  kind: "Full-time" | "Internship" | "Mentorship" | "Teaching";
  summary: string;
  highlights: string[];
  stack?: string[];
};

export type ArchitectureNode = { label: string; detail?: string };

export type ProjectStatus = "Concept" | "In progress" | "Shipped";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** One or two sentences, used on the card and in metadata. */
  summary: string;
  status: ProjectStatus;
  year: string;
  category: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  /**
   * Architecture shown as a left-to-right flow of layers on the card and the
   * write-up page. Each layer is a column of nodes.
   */
  architecture: { layer: string; nodes: ArchitectureNode[] }[];
  architectureNotes: string[];
  links: {
    github?: string; // leave undefined until the repository exists
    live?: string; // leave undefined until a demo is deployed
  };
  /** Optional screenshots in /public/images/projects. Leave empty for concepts. */
  screenshots?: { src: string; alt: string }[];
};

/**
 * A forward deployed engineering project (FDE & AI section, /fde/<slug> page).
 * Defined in src/config/site.config.ts. Text may use `backticks` for inline code.
 */
export type FdeProject = {
  slug: string; // URL: /fde/<slug>
  name: string;
  tagline: string;
  /** One or two sentences for the card and search results. */
  summary: string;
  status: ProjectStatus;
  /** Tools it integrates with, shown as tags. */
  connectsTo: string[];
  problem: {
    intro: string;
    /** Optional bullet list after the intro. */
    points?: string[];
    /** Paragraphs after the list. */
    closing?: string[];
  };
  /** Numbered flow. */
  howItWorks: { title: string; detail: string }[];
  /** Where AI is used and where fixed rules are used instead. */
  aiSplit: { rules: string[]; ai: string[] };
  customerGets: string;
  /** `title` is optional and shown in bold before the detail. */
  hardParts: { title?: string; detail: string }[];
  links?: { github?: string; live?: string };
};

export type Credential = {
  title: string;
  issuer: string;
  detail?: string;
  period?: string;
  /** One sourced number, shown large with its sentence on the same line. */
};
