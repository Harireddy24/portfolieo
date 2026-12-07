"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ProfileAvatar } from "@/components/ProfileAvatar";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pt-24"
    >
      {/* Animated background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern opacity-40 dark:opacity-25"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.07, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 -top-24 -z-10 h-96 w-96 rounded-full bg-violet-500/15 blur-[120px] dark:bg-violet-600/25"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 top-16 -z-10 h-96 w-96 rounded-full bg-cyan-400/15 blur-[120px] dark:bg-cyan-500/20"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
          >
            <MapPin className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{PROFILE.displayName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-4 font-display text-base font-semibold tracking-wide text-violet-700 dark:text-cyan-300 sm:text-lg"
          >
            {PROFILE.roleLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-muted sm:text-lg"
          >
            {PROFILE.heroTagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              View Projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download="Hari_Narayana_Reddy_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-violet-500/50 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-muted">
              Connect
            </span>
            <div className="h-px w-6 bg-slate-300 dark:bg-white/15" />

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Hari Narayana Reddy's LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>

            {PROFILE.githubUrl ? (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Hari Narayana Reddy's GitHub profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-violet-500/40 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:text-violet-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            ) : (
              <a
                href="#contact"
                title="GitHub profile placeholder — link your GitHub URL in data/portfolio.ts"
                className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-slate-500 transition hover:border-violet-500/40 hover:text-slate-700 dark:border-white/15 dark:bg-white/[0.03] dark:text-muted dark:hover:text-slate-200"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub (Link Pending)
              </a>
            )}
          </motion.div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-5">
          <ProfileAvatar />
        </div>
      </div>
    </section>
  );
}
