/**
 * Contact form email template (HTML + plain-text fallback).
 *
 * Used by src/app/api/contact/route.ts. To change how inquiry emails look in
 * your inbox, edit this file. Rules followed here:
 * - Every user-supplied value is HTML-escaped before it goes into the HTML.
 * - Name and email have newlines stripped before use in the subject or headers.
 * - Inline CSS and table layout only, because Gmail and most clients ignore
 *   <style> blocks and modern layout. Colors are mid-contrast so Gmail's dark
 *   mode, which re-tints emails automatically, keeps everything readable.
 */

import { SITE_TIME_ZONE } from "@/lib/date";

export type ContactEmailInput = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  receivedAt?: Date;
};

export type ContactEmail = {
  subject: string;
  html: string;
  text: string;
  /** Header-safe versions, for use in replyTo and logging. */
  safeName: string;
  safeEmail: string;
};


/** Escape text for safe insertion into HTML. */
export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

/** Remove line breaks and control characters so a value can't add email headers. */
export function headerSafe(value: string, maxLength = 120) {
  return value
    .replace(/[\r\n\t\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** Format: day, short month, year, then time, e.g. "2 Dec <year>, 7:15 pm IST". */
export function formatIst(date: Date) {
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: SITE_TIME_ZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

export function buildContactEmail(input: ContactEmailInput): ContactEmail {
  const safeName = headerSafe(input.name, 100);
  const safeEmail = headerSafe(input.email, 254).replace(/\s/g, "");
  const visitorSubject = input.subject ? headerSafe(input.subject, 150) : "";
  const received = formatIst(input.receivedAt ?? new Date());
  // Normalise line endings so the message keeps the visitor's line breaks.
  const message = input.message.replace(/\r\n?/g, "\n").trim();

  const subject = headerSafe(
    visitorSubject
      ? `New Portfolio Inquiry from ${safeName}: ${visitorSubject}`
      : `New Portfolio Inquiry from ${safeName}`,
    200,
  );

  /* ---------------- Plain-text version ---------------- */
  const text = [
    "New portfolio inquiry",
    "=====================",
    "",
    `Name:     ${safeName}`,
    `Email:    ${safeEmail}`,
    `Received: ${received}`,
    ...(visitorSubject ? [`Subject:  ${visitorSubject}`] : []),
    "",
    "Message",
    "-------",
    message,
    "",
    "---",
    `Reply to this email to answer ${safeName} directly.`,
  ].join("\n");

  /* ---------------- HTML version ---------------- */
  const e = {
    name: escapeHtml(safeName),
    email: escapeHtml(safeEmail),
    mailto: escapeHtml(`mailto:${encodeURIComponent(safeEmail).replace(/%40/g, "@")}`),
    subject: escapeHtml(visitorSubject),
    received: escapeHtml(received),
    message: escapeHtml(message).replace(/\n/g, "<br>"),
  };

  const font =
    "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
  const row = (label: string, value: string) => `
              <tr>
                <td style="${font}padding:6px 12px 6px 0;width:88px;vertical-align:top;font-size:13px;line-height:20px;color:#6b737a;">${label}</td>
                <td style="${font}padding:6px 0;vertical-align:top;font-size:15px;line-height:20px;color:#16191c;word-break:break-word;">${value}</td>
              </tr>`;

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f4f1;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${e.name} sent a message through your portfolio.</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4f4f1" style="background-color:#f4f4f1;">
      <tr>
        <td align="center" style="padding:24px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:560px;background-color:#ffffff;border:1px solid #dcddd7;border-radius:12px;">
            <tr>
              <td style="padding:0;height:4px;line-height:4px;font-size:0;background-color:#0e7568;border-radius:12px 12px 0 0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:24px 24px 8px 24px;">
                <p style="${font}margin:0 0 4px 0;font-size:12px;line-height:16px;letter-spacing:0.04em;color:#0e7568;font-weight:600;">Portfolio contact form</p>
                <h1 style="${font}margin:0;font-size:22px;line-height:28px;color:#16191c;font-weight:700;">New portfolio inquiry</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 24px 0 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #e6e7e2;border-bottom:1px solid #e6e7e2;">
                  <tr><td style="padding:6px 0 0 0;"></td></tr>${row("Name", e.name)}${row(
                    "Email",
                    `<a href="${e.mailto}" style="color:#0e7568;text-decoration:underline;">${e.email}</a>`,
                  )}${row("Received", e.received)}${visitorSubject ? row("Subject", e.subject) : ""}
                  <tr><td style="padding:0 0 6px 0;"></td></tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 24px 4px 24px;">
                <p style="${font}margin:0 0 8px 0;font-size:13px;line-height:20px;color:#6b737a;">Message</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td bgcolor="#f6f6f3" style="${font}padding:14px 16px;background-color:#f6f6f3;border-left:3px solid #0e7568;border-radius:4px;font-size:15px;line-height:23px;color:#16191c;word-break:break-word;">${e.message}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="${font}padding:20px 24px 24px 24px;font-size:13px;line-height:20px;color:#545c63;">
                Reply to this email to answer ${e.name} directly.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text, safeName, safeEmail };
}
