"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { buttonClass } from "@/components/ui/button";
import { buildMailto, contactSchema, type ContactInput } from "@/lib/contact-schema";
import { site } from "@/config/site.config";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "sent" }
  | { kind: "fallback"; mailto: string; reason: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", company: "" },
    mode: "onTouched",
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus({ kind: "idle" });
    const mailto = buildMailto(site.email, data);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };

      if (res.ok && json.ok) {
        setStatus({ kind: "sent" });
        reset();
        return;
      }
      if (json.fallback) {
        // Email sending isn't available: hand the message to the visitor's email app.
        setStatus({ kind: "fallback", mailto, reason: json.error ?? "Email sending isn't available right now." });
        window.location.href = mailto;
        return;
      }
      setStatus({ kind: "error", message: json.error ?? "The message wasn't sent. Check the fields and try again." });
    } catch {
      setStatus({ kind: "fallback", mailto, reason: "The site couldn't reach the server." });
      window.location.href = mailto;
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-accent-soft p-8">
        <CheckCircle2 className="size-6 text-accent" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-semibold">Message sent</p>
        <p className="mt-2 text-muted">Thanks for writing. I&apos;ll reply to the email address you gave.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClass("secondary", "mt-6")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="rounded-2xl border border-line-strong bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} id="name">
          <input id="name" autoComplete="name" {...register("name")} className={inputClass(!!errors.name)} {...describedBy("name", errors.name)} />
        </Field>
        <Field label="Email" error={errors.email?.message} id="email">
          <input id="email" type="email" autoComplete="email" {...register("email")} className={inputClass(!!errors.email)} {...describedBy("email", errors.email)} />
        </Field>
      </div>
      <Field label="Subject" optional error={errors.subject?.message} id="subject" className="mt-5">
        <input id="subject" {...register("subject")} className={inputClass(!!errors.subject)} {...describedBy("subject", errors.subject)} />
      </Field>
      <Field label="Message" error={errors.message?.message} id="message" className="mt-5">
        <textarea
          id="message"
          rows={6}
          {...register("message")}
          className={cn(inputClass(!!errors.message), "resize-y")}
          {...describedBy("message", errors.message)}
        />
      </Field>

      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={isSubmitting} className={buttonClass("primary")}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-subtle">Or email me directly at {site.email}</p>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status.kind === "fallback" ? (
          <p className="mt-5 flex gap-3 rounded-lg border border-line bg-base p-4 text-sm text-muted">
            <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              {status.reason} Your email app should open with the message filled in.{" "}
              <a href={status.mailto} className="font-medium text-ink underline underline-offset-4">
                Open it again
              </a>{" "}
              if it didn&apos;t.
            </span>
          </p>
        ) : null}
        {status.kind === "error" ? (
          <p role="alert" className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-ink">
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function describedBy(id: string, error: unknown) {
  return error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
}

function inputClass(invalid: boolean) {
  return cn(
    "mt-2 block w-full rounded-lg border bg-base px-3.5 py-2.5 text-ink placeholder:text-subtle transition-colors focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/40",
    invalid ? "border-red-500/70" : "border-line-strong focus:border-accent",
  );
}

function Field({
  label,
  id,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional ? <span className="font-normal text-subtle"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-500 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
