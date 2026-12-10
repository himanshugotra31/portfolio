/**
 * ============================================================================
 *  SITE CONFIG: the one file to edit for personal details and skills
 * ============================================================================
 *
 *  Everything that describes you and is reused around the site lives here:
 *  name, role, years of experience, contact details, social links, résumé,
 *  photo, hero text, stat counters, SEO text, feature toggles and skills.
 *  Components read these values; none of them are typed into the page code.
 *
 *  After editing, save the file. `npm run dev` reloads the page automatically.
 *  Longer copy (About paragraphs, experience, projects, the FDE section and
 *  credentials) lives in src/content/. See README.md, "Editing content".
 * ============================================================================
 */

import type { FdeProject, NavItem, SkillCategory, Stat } from "@/content/types";

/* ---------------------------------------------------------------------------
 * 1. Experience
 * Change this one number and every "4+ years" on the site updates
 * (hero, About stats, SEO description).
 * ------------------------------------------------------------------------- */
const experienceYears = 4;

/** Ready-made labels built from experienceYears. Don't edit these; edit the number above. */
export const experience = {
  years: experienceYears,
  short: `${experienceYears}+`, // "4+"
  label: `${experienceYears}+ years`, // "4+ years"
};

/* ---------------------------------------------------------------------------
 * 2. Personal details, contact, links and files
 * ------------------------------------------------------------------------- */
const phone = "+91-9675066299";

export const site = {
  name: "Himanshu Gotra",
  /** Shown in the logo badge in the header. */
  initials: "HG",
  /** Your headline role. Used in the page title, footer and structured data. */
  title: "Full Stack Engineer",
  /** Current job, shown in the hero and About stats. */
  currentRole: "Application Engineer",
  currentCompany: "Quadrafort Technologies Ltd.",

  /** Used in the About stats and in structured data for search engines. */
  degree: "B.E. Computer Science",
  university: "Bennett University",

  location: "Noida, India",
  /** Used in structured data for search engines. */
  city: "Noida",
  countryCode: "IN",

  email: "himanshugotra234@gmail.com",
  /** Shown as written. The clickable tel: link is built from it automatically. */
  phone,
  phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,

  linkedin: "https://linkedin.com/in/himanshu-gotra",
  github: "https://github.com/himanshugotra31",
  githubUsername: "himanshugotra31",

  /**
   * Résumé files, kept in public/resume/ (Next.js serves public/ from the site
   * root, so public/resume/x.pdf is the URL /resume/x.pdf). `path` is the PDF behind every
   * "Résumé" download button; `docxPath` is the editable Word copy offered as a
   * secondary link in the Contact section (set it to "" to hide that link).
   * Paths are URLs starting with "/". `downloadName` / `docxDownloadName` are
   * the file names visitors' browsers save them as.
   * Regenerate both files with `npm run resume` (see README, "Resume").
   */
  resume: {
    path: "/resume/Himanshu-Gotra-Resume.pdf",
    downloadName: "Himanshu-Gotra-Resume.pdf",
    docxPath: "/resume/Himanshu-Gotra-Resume.docx" as string,
    docxDownloadName: "Himanshu-Gotra-Resume.docx",
  },

  /**
   * Profile photo, inside /public. Set width/height to the image's real pixel
   * size so it is never stretched. Also used as the social sharing image.
   */
  photo: {
    src: "/images/himanshu-gotra-profile-photo.png",
    width: 1254,
    height: 1254,
    alt: "Portrait of Himanshu Gotra",
  },

  /**
   * Theme every visitor sees first: "dark" or "light", regardless of their
   * operating system setting. Once they use the toggle, their choice is saved
   * in the browser and used on later visits instead.
   */
  defaultTheme: "light" as "dark" | "light",

  /* Feature toggles */
  features: {
    /**
     * GitHub contribution heatmap under "Selected work". It's built but hidden
     * until there's activity to show. Set to true to display it.
     */
    showGithub: false,
  },
} as const;

/* ---------------------------------------------------------------------------
 * 3. Hero (the first screen)
 * ------------------------------------------------------------------------- */
export const hero = {
  /** The role line under your name, shown with "|" between items. */
  roles: ["Full Stack Engineer", "AI & Agentic Systems", "Cloud"],
  /** Short bio under the role line. Keep it to two or three sentences. */
  body: `Full stack engineer with ${experience.label} building enterprise applications, REST APIs and system integrations. I turn messy business workflows into reliable, scalable software, and I'm now bringing LLMs and agentic AI into real products.`,
  /** Small line under the buttons. */
  footnote: `Currently ${site.currentRole} at ${site.currentCompany}, with ${experience.label} of building production software.`,
  primaryCta: { label: "See my work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
};

/* ---------------------------------------------------------------------------
 * 4. Stat counters (the facts list under the photo in About)
 * Add, remove or reorder rows freely.
 * ------------------------------------------------------------------------- */
export const stats: Stat[] = [
  { label: "Experience", value: experience.label },
  { label: "Currently", value: `${site.currentRole}, ${site.currentCompany.replace(/ Ltd\.?$/, "")}` },
  { label: "Education", value: `${site.degree}, ${site.university}` },
  { label: "Based in", value: site.location },
];

/* ---------------------------------------------------------------------------
 * 5. SEO and sharing
 * `title` is the browser tab and search result title on the home page.
 * `description` is the search result snippet and link preview text.
 * The public site address is set with NEXT_PUBLIC_SITE_URL in .env.local.
 * ------------------------------------------------------------------------- */
export const seo = {
  title: `${site.name} | ${site.title}`,
  /** Template for other pages, e.g. "CommerceFlow | Himanshu Gotra". */
  titleTemplate: `%s | ${site.name}`,
  description: `${site.name} is an engineer working across AI, web and cloud systems, with ${experience.label} of experience building enterprise applications, APIs and system integrations.`,
  keywords: [
    site.name,
    "Full Stack Engineer",
    "Forward Deployed Engineer",
    "Backend Engineer",
    "AI Engineer",
    "API Integrations",
    "Cloud",
    site.city,
  ],
  locale: "en_IN",
};

/* ---------------------------------------------------------------------------
 * 6. Navigation (header, mobile menu and footer)
 * `href` must match a section id on the home page.
 * ------------------------------------------------------------------------- */
export const nav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "FDE & AI", href: "#fde" },
  { label: "Contact", href: "#contact" },
];

/* ---------------------------------------------------------------------------
 * 7. Skills
 * Each object below is one row in the Skills section, in the order shown.
 *
 *  HOW TO ADD A SKILL
 *    Add a string to a category's `items` array:
 *      items: ["PHP", "CodeIgniter", "Go"],
 *
 *  HOW TO ADD A CATEGORY (a new row)
 *    Add a new object anywhere in the array:
 *      {
 *        title: "Mobile",
 *        description: "Apps I build for phones.",
 *        items: ["React Native", "Expo"],
 *      },
 *
 *  HOW TO ADD A BADGE (such as "Learning")
 *    Add `badge: "Learning"` to a category. The badge appears next to the
 *    title, and that row's skills are drawn with a dashed outline so they read
 *    as developing skills. Remove the line to make the row standard again.
 *    Any short text works, e.g. badge: "New".
 *
 *  Nothing else needs to change: the page renders from this array.
 * ------------------------------------------------------------------------- */
export const skills: SkillCategory[] = [
  {
    title: "Backend",
    description: "Where most of my professional work lives.",
    items: [
      "PHP",
      "CodeIgniter",
      "Laravel",
      "Java",
      "Spring Boot",
      "Python",
      "RESTful APIs",
      "MVC architecture",
      "Object-oriented programming",
    ],
  },
  {
    title: "Frontend",
    description: "Responsive interfaces for the systems I build.",
    items: ["JavaScript", "jQuery", "HTML5", "CSS3", "Bootstrap", "AJAX", "Responsive design"],
  },
  {
    title: "Data & performance",
    description: "Keeping queries fast as data grows.",
    items: [
      "MySQL",
      "MongoDB",
      "Redis",
      "Indexing",
      "Query optimisation",
      "Database design",
      "Caching strategies",
    ],
  },
  {
    title: "Security & integrations",
    description: "Connecting systems without opening holes.",
    items: [
      "JWT authentication",
      "Role-based access control",
      "OWASP practices",
      "Third-party APIs",
      "CTI integration",
      "VoIP integration",
      "Webhooks",
      "Payment gateways",
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Shipping and running what I build.",
    items: [
      "Git & GitHub",
      "Linux",
      "Docker",
      "AWS fundamentals",
      "CI/CD fundamentals",
      "Application deployment",
      "Infrastructure monitoring",
    ],
  },
  {
    title: "AI & forward deployed",
    description: "Actively developing. Learning by building, not yet a long track record.",
    badge: "Learning",
    items: [
      "LLM integration",
      "AI agent development",
      "Agentic workflows",
      "Prompt engineering",
      "Workflow automation",
      "Rapid prototyping",
      "Solution engineering",
      "Customer problem discovery",
    ],
  },
];

/* ---------------------------------------------------------------------------
 * 8. FDE projects (cards in the "FDE & AI" section + a page at /fde/<slug>)
 *
 *  HOW TO EDIT
 *    Change any text below and save. Wrap code names in `backticks` to show
 *    them as inline code. The card and the detail page update together.
 *
 *  HOW TO ADD A PROJECT
 *    Copy one object, give it a unique `slug` (lowercase, hyphens only), and
 *    fill in the fields. The page /fde/<slug>, its search metadata and its
 *    sitemap entry are created automatically.
 *
 *  STATUS
 *    "Concept" (designed, not built), "In progress" or "Shipped".
 *    Optional `links: { github: "https://...", live: "https://..." }` replace
 *    the "coming soon" placeholders on the detail page.
 * ------------------------------------------------------------------------- */
export const fdeProjects: FdeProject[] = [
  {
    slug: "docdrift",
    name: "DocDrift",
    tagline: "Keeps documentation in step with shipped code.",
    summary:
      "Watches pull requests for changes customers can see, finds every doc that describes them, and drafts the fixes.",
    status: "Concept",
    connectsTo: ["GitHub App", "OpenAPI", "Zendesk", "Intercom"],
    problem: {
      intro:
        "A developer at a payments company renames an API field from `customer_id` to `account_id` and merges the change. Nobody updates:",
      points: [
        "the API reference page, which still shows `customer_id`",
        "the quick-start guide's code example",
        "the help-centre article \"Connecting via the API\"",
      ],
      closing: [
        "A week later, a new customer copies the example, gets an error, and opens a support ticket. Support escalates to engineering, and someone eventually finds the out-of-date page. Multiply that across hundreds of changes a year. Docs quietly decay, and every broken page costs support time and damages trust. It happens because the people who change the code aren't the people who own the docs, and nothing connects the two.",
      ],
    },
    howItWorks: [
      {
        title: "Setup",
        detail:
          "The company installs DocDrift as a GitHub App on its code repo and docs repo. It can also connect the help centre (Zendesk or Intercom).",
      },
      {
        title: "Building a map",
        detail:
          "DocDrift works out which docs describe which parts of the code: API endpoints and fields from the API specification (an OpenAPI file), public functions, CLI flags (command-line options) and config settings read directly from the code, and every code example in the docs. It links each doc paragraph and example to the parts of the code it mentions.",
      },
      {
        title: "On every pull request",
        detail:
          "DocDrift checks what changed in the public surface, meaning anything customers can see: a renamed field, a new required parameter, a removed endpoint, a changed default. It then finds every doc that refers to those things.",
      },
      {
        title: "Deciding and drafting",
        detail:
          "For each affected doc, AI judges whether the text is now actually wrong and drafts the correction.",
      },
      {
        title: "Telling the developer",
        detail:
          "It posts a comment on the pull request: \"This change affects 3 docs. Here are the suggested edits.\" One click opens a docs pull request. Help-centre edits go into an approval queue, so someone checks them before they're published.",
      },
      {
        title: "Testing the examples",
        detail:
          "Every night, it pulls the code examples out of the docs and runs them in a sandbox against a test environment. When an example breaks, it opens an issue. The docs effectively become a test suite.",
      },
    ],
    aiSplit: {
      rules: ["Detecting API and code changes", "Finding exact references", "Running the examples"],
      ai: [
        "Deciding whether a paragraph written in plain language is now wrong",
        "Drafting the fix",
        "Linking prose to code when the doc doesn't name it exactly",
      ],
    },
    customerGets:
      "Fewer \"your docs are wrong\" tickets, docs that stay accurate without a dedicated technical writer, and a regular report of how many docs are currently correct.",
    hardParts: [
      {
        title: "Noise",
        detail:
          "If it flags too many false problems, developers will ignore it. Precision matters more than catching everything.",
      },
      {
        detail:
          "Running examples safely needs a sandbox and test credentials from each customer. That's real setup work in their environment.",
      },
      {
        title: "Competition",
        detail:
          "Promptless and others are already in this space, so it would need to be clearly better at one thing.",
      },
    ],
  },
  {
    slug: "reprobot",
    name: "ReproBot",
    tagline: "Turns support tickets into reproducible bug reports.",
    summary:
      "Gathers the error, the session replay and the logs behind a support ticket into one bug report an engineer can act on.",
    status: "Concept",
    connectsTo: [
      "Zendesk",
      "Intercom",
      "Help Scout",
      "Sentry",
      "PostHog",
      "LogRocket",
      "Linear",
      "Jira",
      "GitHub",
    ],
    problem: {
      intro: "A customer writes: \"Checkout doesn't work!! Tried 3 times.\" What usually happens next:",
      points: [
        "Support asks which browser, for a screenshot, and what time it happened. Most of a day passes.",
        "Support files a vague ticket in Jira.",
        "An engineer can't reproduce it and asks for more details. Another day or two.",
        "Meanwhile, Sentry (an error-tracking tool) had recorded the exact error, and the session-replay tool had recorded what the user clicked. Nobody connected them to the ticket.",
      ],
      closing: [
        "All the evidence already exists. It's scattered across four or five tools, and a person has to stitch it together by hand.",
      ],
    },
    howItWorks: [
      {
        title: "Setup",
        detail:
          "Connect the company's tools: help desk (Zendesk, Intercom or Help Scout), error tracking (Sentry), session replay (PostHog or LogRocket), optionally server logs, issue tracker (Linear or Jira), and GitHub.",
      },
      {
        title: "Trigger",
        detail: "A new ticket arrives. AI classifies it as a likely bug, or an agent tags it.",
      },
      {
        title: "Identifying the user",
        detail:
          "ReproBot matches the ticket's email address to the user's ID in the product. It then finds that user's sessions, errors and failed requests around the time of the complaint.",
      },
      {
        title: "Gathering evidence",
        detail:
          "The Sentry error and stack trace (the record of where the code failed), the session-replay link, failed network calls, browser and app version, the most recent deploy, and how many other users hit the same error.",
      },
      {
        title: "Writing the bug report",
        detail:
          "AI turns the evidence into a summary, expected versus actual behaviour, steps to reproduce (taken from the replay's clicks), and the likely cause: the stack trace points to a file, and GitHub shows which recent commit changed that file.",
      },
      {
        title: "Checking for duplicates",
        detail:
          "If an existing Linear issue matches, ReproBot adds the ticket to it (\"+1 affected customer\") instead of creating a new one.",
      },
      {
        title: "Filing it",
        detail:
          "It creates the issue, attaches evidence links, and adds an internal note to the support ticket.",
      },
      {
        title: "Closing the loop",
        detail:
          "When the fix ships, it tells support, and support replies to the customer with the good news.",
      },
    ],
    aiSplit: {
      rules: [
        "Matching the user's identity",
        "Fetching evidence within the right time window",
        "Counting affected users",
        "Linking to commits",
      ],
      ai: [
        "Deciding whether a ticket is a bug",
        "Turning raw evidence into readable steps to reproduce",
        "Spotting duplicate issues",
      ],
    },
    customerGets:
      "Bug reports engineers can act on immediately, faster fixes, less back-and-forth between support and engineering, and customers kept informed automatically.",
    hardParts: [
      {
        detail:
          "Every company tracks user identity differently. Matching a support email to sessions and errors is custom work for each customer. That's the forward deployed engineering part.",
      },
      {
        title: "Privacy",
        detail: "Replays and logs contain personal data, so redaction and strict permissions are needed.",
      },
      {
        detail: "Many integrations means many things can break, so each one needs good error handling.",
      },
      {
        title: "Unclear buyer",
        detail:
          "Support feels the pain and engineering gets the benefit, so it isn't obvious who signs up.",
      },
    ],
  },
];

export function getFdeProject(slug: string) {
  return fdeProjects.find((p) => p.slug === slug);
}
