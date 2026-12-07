"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Database, Sparkles } from "lucide-react";

export function ProfileAvatar() {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-violet-600/35 via-fuchsia-500/20 to-cyan-500/35 blur-3xl animate-pulse-glow"
      />

      {/* Main glassmorphic frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0E1322]/85 dark:shadow-2xl dark:shadow-violet-950/30"
      >
        {/* Top bar */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
            B.Tech • 2022–2026
          </span>
        </div>

        {/* Vector Developer + Data Illustration */}
        <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-full border border-violet-500/25 bg-gradient-to-b from-violet-500/15 via-slate-100/60 to-cyan-500/15 p-4 dark:from-violet-500/20 dark:via-[#11182C] dark:to-cyan-500/15">
          <svg
            viewBox="0 0 220 220"
            className="h-full w-full"
            role="img"
            aria-label="Stylized developer and data analytics avatar illustration for Hari Narayana Reddy"
          >
            <defs>
              <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
              <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>

            {/* Subtle orbit ring */}
            <circle
              cx="110"
              cy="110"
              r="98"
              fill="none"
              stroke="url(#avatarGrad)"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            {/* Shoulders / Hoodie */}
            <path
              d="M46 196 C46 154, 76 138, 110 138 C144 138, 174 154, 174 196 Z"
              fill="url(#shirtGrad)"
              stroke="url(#avatarGrad)"
              strokeWidth="2"
            />
            {/* Collar accent */}
            <path
              d="M88 140 L110 164 L132 140"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Neck */}
            <rect x="97" y="118" width="26" height="24" rx="10" fill="#D9A077" />

            {/* Head */}
            <rect x="76" y="54" width="68" height="76" rx="34" fill="#E6AE86" />

            {/* Hair */}
            <path
              d="M74 86 C74 54, 92 40, 112 40 C134 40, 148 56, 146 84 C138 68, 126 62, 108 62 C92 62, 82 70, 74 86 Z"
              fill="#1E293B"
            />

            {/* Glasses */}
            <rect
              x="84"
              y="84"
              width="22"
              height="15"
              rx="4"
              fill="rgba(6,182,212,0.12)"
              stroke="#8B5CF6"
              strokeWidth="2.2"
            />
            <rect
              x="114"
              y="84"
              width="22"
              height="15"
              rx="4"
              fill="rgba(6,182,212,0.12)"
              stroke="#8B5CF6"
              strokeWidth="2.2"
            />
            <line x1="106" y1="91" x2="114" y2="91" stroke="#8B5CF6" strokeWidth="2.2" />

            {/* Eyes */}
            <circle cx="95" cy="91.5" r="2.3" fill="#0F172A" />
            <circle cx="125" cy="91.5" r="2.3" fill="#0F172A" />

            {/* Smile */}
            <path
              d="M99 109 Q110 117 121 109"
              fill="none"
              stroke="#7C2D12"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Monogram Badge on chest */}
            <circle cx="137" cy="172" r="11" fill="url(#avatarGrad)" />
            <text
              x="137"
              y="175.5"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#FFFFFF"
              fontFamily="monospace"
            >
              HR
            </text>
          </svg>
        </div>

        {/* Summary footer inside card */}
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-2 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <Code2 className="mx-auto h-4 w-4 text-violet-500" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-medium text-slate-700 dark:text-slate-200">
              Python & Web
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-2 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <BarChart3 className="mx-auto h-4 w-4 text-cyan-500" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-medium text-slate-700 dark:text-slate-200">
              Pandas EDA
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-2 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
            <Database className="mx-auto h-4 w-4 text-fuchsia-400" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-medium text-slate-700 dark:text-slate-200">
              SQL / MySQL
            </p>
          </div>
        </div>

        {/* Floating badge */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-3 -top-3 flex items-center gap-1.5 rounded-full border border-violet-500/35 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-lg dark:bg-[#13192C] dark:text-white"
        >
          <Sparkles className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
          Open to Opportunities
        </motion.div>
      </motion.div>
    </div>
  );
}
