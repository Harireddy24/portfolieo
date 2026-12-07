"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ContactFormValues, validateContactForm } from "@/lib/validation";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const check = validateContactForm(values);
    if (!check.valid) {
      setErrors(check.errors);
      setStatus("error");
      setServerMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Partial<Record<keyof ContactFormValues, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setServerMessage(
          data.message || "Unable to send your message right now. Please try email directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message || "Thank you for reaching out! Your message has been received."
      );
      setValues(INITIAL_VALUES);
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your message. Please try again or email directly."
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's connect and build something meaningful."
          description="Open to entry-level Software Developer, Python Developer, Data Analyst, and Full-Stack internship or graduate opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="glass-card p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Direct Contact
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-muted">
                Reach out via email, LinkedIn, or the contact form.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition hover:border-violet-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-muted">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-muted">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      hari-narayana-reddy-790740280
                    </p>
                  </div>
                </a>

                {PROFILE.githubUrl ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition hover:border-violet-500/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-800 dark:bg-white/10 dark:text-white">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-muted">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        View Repositories
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-3.5 dark:border-white/15 dark:bg-white/[0.02]">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-muted">
                        GitHub (Placeholder)
                      </p>
                      <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                        Add your GitHub URL in data/portfolio.ts
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-muted">
                      Phone &amp; Location
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.phone}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-muted">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1} className="glass-card p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      "w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-[#080B14]/70 dark:text-white dark:placeholder:text-slate-500",
                      errors.name
                        ? "border-rose-500 focus:ring-rose-500/40"
                        : "border-slate-200 focus:border-violet-500 focus:ring-violet-500/30 dark:border-white/10"
                    )}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      "w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-[#080B14]/70 dark:text-white dark:placeholder:text-slate-500",
                      errors.email
                        ? "border-rose-500 focus:ring-rose-500/40"
                        : "border-slate-200 focus:border-violet-500 focus:ring-violet-500/30 dark:border-white/10"
                    )}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Opportunity / Project Inquiry"
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className={cn(
                    "w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-[#080B14]/70 dark:text-white dark:placeholder:text-slate-500",
                    errors.subject
                      ? "border-rose-500 focus:ring-rose-500/40"
                      : "border-slate-200 focus:border-violet-500 focus:ring-violet-500/30 dark:border-white/10"
                  )}
                />
                {errors.subject && (
                  <p id="subject-error" className="mt-1.5 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(
                    "w-full resize-y rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-[#080B14]/70 dark:text-white dark:placeholder:text-slate-500",
                    errors.message
                      ? "border-rose-500 focus:ring-rose-500/40"
                      : "border-slate-200 focus:border-violet-500 focus:ring-violet-500/30 dark:border-white/10"
                  )}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {serverMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "flex items-start gap-2.5 rounded-xl border p-3.5 text-sm",
                    status === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  )}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{serverMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
