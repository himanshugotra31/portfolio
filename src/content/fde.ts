/** Forward deployed engineering & AI section. */
export const fde = {
  heading: "Forward deployed engineering",
  intro:
    "This is where I'm heading. Forward deployed engineering means working close to the people with the problem, then designing, building and shipping the solution with them. My integration and backend work is a natural starting point; AI and agents are the part I'm actively building up.",
  /** How I approach a problem. This is a real sequence, so it is numbered. */
  approach: [
    {
      title: "Understand the workflow",
      description: "Sit with the people doing the work and find where time and accuracy are lost.",
    },
    {
      title: "Prototype quickly",
      description: "Build the smallest version that proves the idea against real data.",
    },
    {
      title: "Integrate with what exists",
      description: "Connect to the systems already in use: APIs, databases, telephony, payments.",
    },
    {
      title: "Ship and iterate",
      description: "Deploy, watch how it is used, and improve it with the people using it.",
    },
  ],
  /** Heading and intro above the project cards. The projects themselves are in src/config/site.config.ts (fdeProjects). */
  projectsHeading: "Project concepts",
  projectsIntro:
    "Products I would build as a forward deployed engineer: a real problem, how the system would work, where AI belongs, and what makes it hard. They are designs, not shipped products.",
  exploring: [
    "LLM APIs and tool calling",
    "Coordinating several agents",
    "Retrieval over company documents",
    "Prompt design and evaluation",
    "Workflow automation",
  ],
};
