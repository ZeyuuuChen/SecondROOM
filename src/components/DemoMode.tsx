"use client";

interface DemoModeProps {
  onStart: () => void;
}

/** Entry control for curated 8-round demo sequence. */
export function DemoMode({ onStart }: DemoModeProps) {
  return (
    <button
      type="button"
      onClick={onStart}
      aria-label="Start demo mode"
      className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-300 transition hover:bg-emerald-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
    >
      DEMO
    </button>
  );
}
