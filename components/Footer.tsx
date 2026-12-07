"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/80 py-12 backdrop-blur dark:border-white/10 dark:bg-[#060911]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 font-display text-xs font-bold text-white">
                {PROFILE.shortBrand}
              </span>
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-muted">
              {PROFILE.roleLine}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-600 transition hover:text-violet-600 dark:text-muted dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social & Back to top */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Hari Narayana Reddy"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-violet-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-violet-500/40 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-muted sm:flex-row">
          <p>
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
