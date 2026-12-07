import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F8FAFC] px-4 text-center dark:bg-[#080B14]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div className="glass-card relative max-w-md p-8 sm:p-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-300">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Return to
          Hari Narayana Reddy&apos;s portfolio home.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
