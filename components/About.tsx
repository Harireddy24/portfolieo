"use client";

import { Compass, GraduationCap, Languages, Sparkles, UserCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Analytical engineering roots, building toward full-stack & data science."
          description="Combining mechanical engineering problem-solving with Python, SQL, data visualization, and modern web development."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <Reveal className="glass-card p-7 sm:p-9 lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {PROFILE.fullName}
                </h3>
                <p className="text-xs text-slate-500 dark:text-muted">
                  B.Tech Mechanical Engineering • Aspiring Software & Data Professional
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4 dark:bg-cyan-500/[0.06]">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                Career Objective
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {PROFILE.careerObjective}
              </p>
            </div>
          </Reveal>

          {/* Structured Snapshot */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Reveal delay={0.08} className="glass-card glass-card-hover p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Academic Foundation
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-muted">
                    B.Tech in Mechanical Engineering (2022–2026) at Rajeev Gandhi Memorial
                    College of Engineering and Technology — CGPA: 7.0/10.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="glass-card glass-card-hover p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Current Learning Focus
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-muted">
                    Building practical projects across Python, Pandas, Matplotlib, SQL/MySQL,
                    and modern React &amp; Next.js full-stack workflows.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="glass-card glass-card-hover p-6 sm:col-span-2 lg:col-span-1">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Soft Skills &amp; Languages
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {PROFILE.softSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-muted">
                    <Languages className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                    <span>Languages: {PROFILE.languages.join(" • ")}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
