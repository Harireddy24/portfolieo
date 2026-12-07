"use client";

import { Award, Cloud, Cpu, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS, CertificationItem } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

function getCertIcon(category: CertificationItem["category"]) {
  switch (category) {
    case "Cloud":
      return Cloud;
    case "Cybersecurity":
      return ShieldCheck;
    case "Embedded & IoT":
    case "Robotics":
    default:
      return Cpu;
  }
}

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified technical programs & foundations."
          description="Cross-disciplinary certifications spanning IoT, Robotics, Embedded Systems, Cybersecurity, and Cloud fundamentals."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = getCertIcon(cert.category);
            return (
              <Reveal
                key={cert.id}
                delay={idx * 0.06}
                className="glass-card glass-card-hover flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-600 dark:text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-muted">
                    {cert.focus}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-200/80 pt-4 text-xs font-medium text-violet-600 dark:border-white/10 dark:text-violet-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{cert.credentialNote}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
