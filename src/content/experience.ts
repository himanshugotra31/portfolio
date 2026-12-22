import { site } from "@/config/site.config";
import type { Role } from "./types";

/**
 * Experience, newest first. Only add measurable results you can verify.
 * Leave `period` undefined instead of guessing dates.
 */
export const roles: Role[] = [
  {
    id: "role-quadrafort",
    organization: site.currentCompany,
    title: site.currentRole,
    period: "Mar 2023 to present",
    location: site.location,
    kind: "Full-time",
    summary:
      "Building and maintaining enterprise web applications, the APIs behind them and the integrations that connect them to the rest of the business.",
    highlights: [
      "Developed enterprise web applications using PHP and CodeIgniter with an MVC architecture.",
      "Designed and maintained RESTful APIs for business-critical applications.",
      "Worked on database optimisation, indexing and caching strategies.",
      "Integrated CTI/VoIP calling systems into customer support applications.",
      "Implemented authentication and authorisation with JWT and role-based access control.",
      "Refactored legacy application code and improved application performance.",
      "Collaborated with frontend, QA and DevOps teams.",
      "Managed development workflows with Git, Jira and Agile practices.",
    ],
    stack: ["PHP", "CodeIgniter", "MySQL", "Redis", "REST APIs", "JWT", "CTI/VoIP", "Git", "Jira"],
  },
  {
    id: "role-jv-technologies",
    organization: "JV Technologies",
    title: "Summer Intern",
    period: "Jun 2022 to Aug 2022",
    kind: "Internship",
    summary: "Three-month summer internship.",
    highlights: [],
  },
  {
    id: "role-scaler",
    organization: "Scaler Academy",
    title: "Mentor",
    kind: "Mentorship",
    summary: "Mentoring students and working professionals through their software engineering learning.",
    highlights: ["Guided 20+ students and professionals."],
  },
  {
    id: "role-bennett",
    organization: site.university,
    title: "Teaching Assistant",
    kind: "Teaching",
    summary: "Supported computer science coursework as a teaching assistant during my degree.",
    highlights: ["Assisted with teaching for computer science students."],
  },
];
