import { site } from "@/config/site.config";
import type { Credential } from "./types";

export const education: Credential[] = [
  {
    title: "Bachelor of Engineering, Computer Science and Engineering",
    issuer: site.university,
    period: "2019 to 2023",
  },
];

export const certifications: Credential[] = [
  { title: "MongoDB Certified SI Associate", issuer: "MongoDB University" },
  { title: "AWS Academy Cloud Foundations", issuer: "Amazon Web Services" },
];

export const recognition: Credential[] = [
  { title: "Mentored 20+ students and professionals", issuer: "Scaler Academy" },
  { title: "Teaching Assistant", issuer: site.university },
];
