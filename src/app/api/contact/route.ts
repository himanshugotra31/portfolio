import { NextResponse } from "next/server";
import { Resend } from "resend";

import { site } from "@/config/site.config";
import { contactSchema } from "@/lib/contact-schema";
import { buildContactEmail } from "@/lib/email/contact-email";

export const runtime = "nodejs";

// Basic per-IP rate limit (per server instance): 5 messages per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

/**
 * Where messages go and who they come from. Set these in .env.local (and in
 * Vercel's environment variables). CONTACT_TO_EMAIL falls back to the email in
 * src/config/site.config.ts; CONTACT_FROM_EMAIL falls back to Resend's test sender.
 */
function mailSettings() {
  return {
    to: (process.env.CONTACT_TO_EMAIL || site.email)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    from: process.env.CONTACT_FROM_EMAIL || `${site.name} - Portfolio <onboarding@resend.dev>`,
  };
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The request body must be JSON." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Some fields need attention.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  // Bots fill the hidden field; pretend success so they don't retry.
  if (parsed.data.company) return NextResponse.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages from this connection. Try again in a few minutes." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Not configured: the client falls back to the visitor's email app.
    // Returned as 200 so it isn't logged as an error in the browser console.
    return NextResponse.json({ ok: false, fallback: true, error: "Email sending isn't configured on this site yet." });
  }

  const { name, email, subject, message } = parsed.data;
  const mail = buildContactEmail({ name, email, subject, message });
  const { to, from } = mailSettings();

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: mail.safeEmail, // reply straight from your inbox
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });

    if (error) {
      // Log details on the server only; the visitor gets a plain explanation.
      console.error("[contact] Resend rejected the email:", error.name, error.message);
      return NextResponse.json(
        {
          ok: false,
          fallback: true,
          error: "The message couldn't be sent from the site.",
        },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("[contact] Could not reach Resend:", err);
    return NextResponse.json(
      { ok: false, fallback: true, error: "The email service couldn't be reached." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
