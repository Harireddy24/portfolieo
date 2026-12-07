export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] dark:bg-[#080B14]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-500" />
        <p className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-muted">
          Loading portfolio...
        </p>
      </div>
    </div>
  );
}
