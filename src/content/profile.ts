import { experience } from "@/config/site.config";
import type { FocusArea } from "./types";

/**
 * About section copy. Personal details, the hero text and the stats list are in
 * src/config/site.config.ts; years of experience come from there too.
 */
export const about = {
  heading: "Engineer first, whatever the stack",
  lead:
    "I work on the server side of business software: the APIs, the database tuning and the integrations that pass data from one system to the next.",
  paragraphs: [
    `Across ${experience.label} in backend and full stack development, I've worked on enterprise applications, RESTful APIs, database optimisation, system integrations and performance work. Much of that foundation was built with PHP, CodeIgniter, Java, Spring Boot and MySQL, but I pick tools for the problem, not the other way round.`,
    "Lately I've been expanding into forward deployed engineering, agentic AI and AI-powered applications, with a focus on connecting what models can do to real business workflows.",
  ],
};

/** The eight areas the portfolio positions you in (About, "What I work on"). */
export const focusAreas: FocusArea[] = [
  {
    title: "Full stack engineering",
    description: "Server-rendered and API-driven web apps, from database schema to the screen.",
  },
  {
    title: "Backend & API engineering",
    description: "REST APIs, MVC services, authentication and the business logic behind them.",
  },
  {
    title: "Integrations & automation",
    description: "CTI/VoIP, payment gateways, webhooks and third-party APIs wired into one flow.",
  },
  {
    title: "Database & performance",
    description: "Indexing, query tuning and caching for applications that have outgrown their first design.",
  },
  {
    title: "System design & architecture",
    description: "Practical structure for systems that need to be maintained by someone other than me.",
  },
  {
    title: "Forward deployed engineering",
    description: "Sitting close to the problem: discovery, prototyping and delivery with the people who use it.",
  },
  {
    title: "AI & agentic engineering",
    description: "LLM integration and agent workflows, a current area of growth rather than a long track record.",
  },
  {
    title: "Cloud & DevOps",
    description: "Linux, Docker, Git-based workflows and AWS fundamentals for getting software deployed.",
  },
];
