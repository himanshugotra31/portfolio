import { z } from "zod";

/**
 * Contact form validation, shared by the form (client) and /api/contact (server).
 * Required: name, email, message. Optional: subject. `company` is a honeypot.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "Keep the email address under 254 characters.")
    .email("Enter a valid email address, like name@company.com."),
  subject: z.string().trim().max(150, "Keep the subject under 150 characters.").optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Add a little more detail (at least 20 characters).")
    .max(5000, "Keep the message under 5,000 characters."),
  /**
   * Honeypot: hidden from people, so only bots fill it in. Any value is
   * accepted here; the API then pretends to succeed without sending anything,
   * so bots get no hint that they were caught.
   */
  company: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function buildMailto(to: string, data: Pick<ContactInput, "name" | "email" | "subject" | "message">) {
  const subject = data.subject?.trim() || `Portfolio enquiry from ${data.name}`;
  const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
