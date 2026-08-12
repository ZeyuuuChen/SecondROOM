"use client";

import type { ReviewDecision } from "@/lib/types";

const DISAGREE_REASONS = [
  "Not what was decided",
  "Missing context",
  "Incorrect attribution",
  "Too confident",
  "Other",
] as const;

const UNCLEAR_REASONS = [
  "Needs more context",
  "Ambiguous wording",
  "Discussion, not decision",
  "Evidence is incomplete",
] as const;

interface ReasonPromptProps {
  kind: ReviewDecision;
  onSkip: () => void;
  onSelect: (reason: string) => void;
}

export function ReasonPrompt({ kind, onSkip, onSelect }: ReasonPromptProps) {
  if (kind === "AGREE") return null;
  const reasons = kind === "DISAGREE" ? DISAGREE_REASONS : UNCLEAR_REASONS;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md border border-[var(--border)] bg-white p-6 shadow-xl animate-fade-up">
        <p className="text-[10px] tracking-[0.22em] text-[var(--muted)]">WHY?</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          Optional — helps others understand
        </h3>
        <div className="mt-5 flex flex-col gap-2">
          {reasons.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onSelect(r)}
              className="focus-ring border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-left text-sm hover:bg-[var(--surface-2)]"
            >
              {r}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onSkip}
          className="focus-ring mt-4 w-full border border-[var(--border)] px-4 py-3 text-sm tracking-[0.12em] text-[var(--muted)]"
        >
          SKIP
        </button>
      </div>
    </div>
  );
}
