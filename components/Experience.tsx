"use client";

import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, INTERNSHIPS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Engineering degree & hands-on industrial internships."
          description="Grounded in mechanical engineering precision, manufacturing workflows, and product engineering methodologies."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Internships Column */}
          <div>
            <Reveal className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Internship Experience
              </h3>
            </Reveal>

            <div className="relative space-y-5 border-l border-slate-200 pl-6 dark:border-white/10">
              {INTERNSHIPS.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.08} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-violet-500 bg-white dark:bg-[#080B14]"
                  />
                  <div className="glass-card glass-card-hover p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                        {item.period}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-muted">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.role}
                    </h4>
                    <p className="text-sm font-medium text-cyan-600 dark:text-cyan-300">
                      {item.organization}
                    </p>

                    <ul className="mt-3 space-y-2">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-sm leading-relaxed text-slate-600 dark:text-muted"
                        >
                          • {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <Reveal className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Education
              </h3>
            </Reveal>

            <div className="relative space-y-5 border-l border-slate-200 pl-6 dark:border-white/10">
              {EDUCATION.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.08} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-cyan-500 bg-white dark:bg-[#080B14]"
                  />
                  <div className="glass-card glass-card-hover p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {item.period}
                      </span>
                      {item.score && (
                        <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          {item.score}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.role}
                    </h4>
                    <p className="text-sm font-medium text-violet-600 dark:text-violet-300">
                      {item.organization}
                    </p>
                    {item.location && (
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-muted">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {item.location}
                      </p>
                    )}

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-sm leading-relaxed text-slate-600 dark:text-muted"
                        >
                          • {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
