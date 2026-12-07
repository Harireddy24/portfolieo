"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, FolderGit2, Github, Layers } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Data Analytics",
  "Backend & SQL",
  "Full-Stack Web",
  "Academic Engineering",
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Practical builds in data analysis, SQL & web development."
          description="Each project card is configured from a centralized data file so new repositories and live demos can be plugged in cleanly as they are published."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-xl px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
                  active
                    ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/20"
                    : "border border-slate-200 bg-white/80 text-slate-600 hover:border-violet-500/40 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-muted dark:hover:text-white"
                )}
              >
                {category}
              </button>
            );
          })}
        </Reveal>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card glass-card-hover group flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                        <Layers className="h-3 w-3" aria-hidden="true" />
                        {project.category}
                      </span>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                {/* Bullet highlights */}
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-muted sm:text-[13px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Tech tags & Links */}
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-violet-500/50 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:text-violet-300"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      Source Code
                    </a>
                  ) : (
                    <span
                      title="Placeholder: Add repository URL in data/portfolio.ts"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-white/15 dark:text-muted"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Link Pending
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                      rel={
                        project.liveUrl.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600/10 px-3.5 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-600/20 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:bg-cyan-500/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Preview
                    </a>
                  ) : (
                    <span
                      title="Placeholder: Add live demo URL in data/portfolio.ts"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-white/15 dark:text-muted"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Demo Link Pending
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
