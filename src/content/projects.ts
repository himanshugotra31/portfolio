import type { Project } from "./types";

/**
 * Selected work. These three are CONCEPT projects: designs, not shipped
 * products. They are labelled as such everywhere they appear.
 *
 * To replace one with a real project: change `status` to "Shipped" or
 * "In progress", update the text, add `links.github` / `links.live`, and
 * optionally add screenshots to /public/images/projects.
 * The write-up page at /work/<slug> is generated automatically.
 */
export const projects: Project[] = [
  {
    slug: "commerceflow",
    name: "CommerceFlow",
    tagline: "An e-commerce backend that keeps stock and payments in step",
    summary:
      "A concept for an e-commerce platform centred on product management, inventory control, order processing and payment integration.",
    status: "Concept",
    year: "2026",
    category: "Full stack",
    problem:
      "Small and mid-sized stores often start on a simple cart that falls over as catalogues and order volumes grow: stock goes out of sync, checkout slows down at peak times and payment failures are hard to trace.",
    solution:
      "A modular MVC application where catalogue, inventory, orders and payments are separate services behind one API. Redis caches hot catalogue reads and holds short-lived stock reservations, and payment status is driven by gateway webhooks rather than browser redirects.",
    features: [
      "Product and category management with variants",
      "Inventory reservations so two customers can't buy the last item",
      "Order lifecycle from cart to fulfilment with status history",
      "Razorpay checkout with webhook-verified payment status",
      "Role-based admin panel for staff",
      "Cached catalogue pages and indexed order queries",
    ],
    stack: ["PHP", "CodeIgniter", "MySQL", "Redis", "Razorpay API", "Bootstrap"],
    architecture: [
      { layer: "Clients", nodes: [{ label: "Storefront" }, { label: "Admin panel" }] },
      {
        layer: "Application",
        nodes: [
          { label: "Catalogue" },
          { label: "Inventory" },
          { label: "Orders" },
          { label: "Payments" },
        ],
      },
      {
        layer: "Data & services",
        nodes: [{ label: "MySQL" }, { label: "Redis cache" }, { label: "Razorpay" }],
      },
    ],
    architectureNotes: [
      "CodeIgniter MVC with one controller and model per domain, sharing a common auth layer.",
      "MySQL is the source of truth; Redis holds cached catalogue reads and stock reservations with expiry.",
      "Razorpay webhooks are signature-verified and processed idempotently, so a repeated event can't double-confirm an order.",
    ],
    links: {},
  },
  {
    slug: "agentconnect",
    name: "AgentConnect",
    tagline: "AI-assisted customer support with human handoff",
    summary:
      "A concept for a support platform where AI agents handle routine conversations and tickets, and hand off to people when they should.",
    status: "Concept",
    year: "2026",
    category: "AI & agents",
    problem:
      "Support teams spend much of their day on repetitive questions, while customers wait for answers that already exist in the knowledge base. Fully automated bots frustrate people when they can't hand over to a human.",
    solution:
      "An agent service that answers from approved knowledge, can call a small set of tools (look up an order, create a ticket) and escalates to a human agent with the full conversation and a summary when confidence is low or the customer asks.",
    features: [
      "Conversational agent grounded in an approved knowledge base",
      "Tool calls for order lookup and ticket creation",
      "Ticket management with priorities and assignment",
      "Human handoff with conversation summary",
      "Conversation logs for reviewing agent behaviour",
      "Configurable escalation rules",
    ],
    stack: ["Python", "FastAPI", "LLM APIs", "Agentic AI", "REST APIs"],
    architecture: [
      { layer: "Channels", nodes: [{ label: "Web chat" }, { label: "Support console" }] },
      {
        layer: "Agent service",
        nodes: [{ label: "Controller" }, { label: "Tools" }, { label: "Handoff rules" }],
      },
      {
        layer: "Data & models",
        nodes: [{ label: "LLM API" }, { label: "Knowledge base" }, { label: "Ticket store" }],
      },
    ],
    architectureNotes: [
      "FastAPI exposes chat and ticket endpoints to the web widget and the support console.",
      "The controller decides between answering, calling a tool or escalating, and records every step.",
      "Tools are plain REST integrations with explicit permissions, so the agent can only do what it is allowed to.",
    ],
    links: {},
  },
  {
    slug: "infrapulse",
    name: "InfraPulse",
    tagline: "One view of application and infrastructure health",
    summary:
      "A concept for a monitoring dashboard that brings application health, API performance, infrastructure metrics, alerts and deployments together.",
    status: "Concept",
    year: "2026",
    category: "Cloud & DevOps",
    problem:
      "When something breaks, engineers jump between server metrics, API logs and the deployment history to work out what changed. The signal is there, just in too many places.",
    solution:
      "Lightweight collectors push host and API metrics to one service, which stores them as time series, evaluates alert rules and lines incidents up against recent deployments from the CI/CD pipeline.",
    features: [
      "Service health and uptime overview",
      "API latency and error rate per endpoint",
      "Host metrics: CPU, memory and disk",
      "Threshold alerts with notifications",
      "Deployment timeline next to metrics",
      "Containerised collectors for quick setup",
    ],
    stack: ["AWS", "Docker", "Linux", "CI/CD", "Monitoring tools"],
    architecture: [
      { layer: "Sources", nodes: [{ label: "Servers" }, { label: "APIs" }, { label: "CI/CD" }] },
      {
        layer: "Pipeline",
        nodes: [{ label: "Collectors" }, { label: "Ingest API" }, { label: "Alert engine" }],
      },
      {
        layer: "Output",
        nodes: [{ label: "Time-series store" }, { label: "Dashboard" }, { label: "Notifications" }],
      },
    ],
    architectureNotes: [
      "Collectors run as Docker containers on each Linux host and push metrics on an interval.",
      "The CI/CD pipeline posts a deployment event on every release so changes can be correlated with metrics.",
      "Designed to run on AWS, with the store and dashboard as separate services.",
    ],
    links: {},
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
