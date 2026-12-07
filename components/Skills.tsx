"use client";

import { BarChart3, Code2, Database, Layout, Server, Wrench } from "lucide-react";
import { PROFILE, SKILL_CATEGORIES, SkillCategory } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { cn, getSkillStageStyles } from "@/lib/utils";

const ICON_MAP: Record<SkillCategory["iconName"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  chart: BarChart3,
  wrench: Wrench,
};

const STAGE_LEGEND = [
  {
    label: "Applied in Projects",
    detail: "Used directly in hands-on data or SQL projects",
  },
  {
    label: "Foundational",
    detail: "Core concepts & coursework fundamentals",
  },
  {
    label: "Developing",
    detail: "Actively learning & building practical skills",
  },
  {
    label: "Workflow Tool",
    detail: "Daily development & notebook tools",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Honest, progress-free skill overview."
          description="Organized across programming, data analytics, full-stack web development, databases, and developer tooling — clearly distinguishing project-applied skills from active learning areas."
        />

        {/* Stage Legend */}
        <Reveal className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur dark:border-white/10 dark:bg-white/[0.03]">
          {STAGE_LEGEND.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 font-medium",
                  getSkillStageStyles(item.label)
                )}
              >
                {item.label}
              </span>
              <span className="hidden text-slate-500 dark:text-muted sm:inline">
                {item.detail}
              </span>
            </div>
          ))}
        </Reveal>

        {/* Skill Category Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className="glass-card glass-card-hover flex flex-col p-6"
              >
                <div className="mb-5 flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-muted">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-slate-50/80 px-3.5 py-2.5 dark:border-white/5 dark:bg-white/[0.025]"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                          {skill.name}
                        </p>
                        {skill.note && (
                          <p className="text-[11px] text-slate-500 dark:text-muted">
                            {skill.note}
                          </p>
                        )}
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                          getSkillStageStyles(skill.stage)
                        )}
                      >
                        {skill.stage}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        {/* Continuous Learning Coursework Strip */}
        <Reveal delay={0.15} className="glass-card mt-8 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Core Analytics &amp; Programming Coursework
              </h3>
              <p className="text-xs text-slate-500 dark:text-muted">
                Structured learning modules highlighted on resume
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
