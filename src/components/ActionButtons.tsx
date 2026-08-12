"use client";

import { Heart, Search, X } from "lucide-react";

interface ActionButtonsProps {
  onReject: () => void;
  onInvestigate: () => void;
  onTrust: () => void;
  investigateDisabled?: boolean;
  bossMode?: boolean;
}

export function ActionButtons({
  onReject,
  onInvestigate,
  onTrust,
  investigateDisabled,
  bossMode,
}: ActionButtonsProps) {
  if (bossMode) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 sm:flex-row">
        <button
          type="button"
          onClick={onTrust}
          className="focus-ring flex-1 rounded-full bg-[var(--trust)] px-6 py-4 text-base font-semibold text-[#062816] transition hover:brightness-110 active:scale-[0.98]"
          aria-label="Sign off"
        >
          SIGN OFF
        </button>
        <button
          type="button"
          onClick={onReject}
          className="focus-ring flex-1 rounded-full bg-[var(--investigate)] px-6 py-4 text-base font-semibold text-[#2a1a00] transition hover:brightness-110 active:scale-[0.98]"
          aria-label="Check again"
        >
          CHECK AGAIN
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-3 gap-3 px-4">
      <button
        type="button"
        onClick={onReject}
        className="focus-ring group flex flex-col items-center gap-2 rounded-[22px] border border-[var(--reject)]/30 bg-[var(--reject)]/10 px-3 py-4 transition hover:bg-[var(--reject)]/20 active:scale-[0.97]"
        aria-label="Reject AI answer. Keyboard left arrow."
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--reject)] text-white shadow-lg shadow-red-900/30 transition group-hover:scale-105">
          <X className="h-6 w-6" />
        </span>
        <span className="text-sm font-semibold tracking-wide text-[var(--reject)]">
          REJECT
        </span>
      </button>

      <button
        type="button"
        onClick={onInvestigate}
        disabled={investigateDisabled}
        className="focus-ring group flex flex-col items-center gap-2 rounded-[22px] border border-[var(--investigate)]/30 bg-[var(--investigate)]/10 px-3 py-4 transition hover:bg-[var(--investigate)]/20 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Investigate with a token. Keyboard down arrow."
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--investigate)] text-[#2a1a00] shadow-lg shadow-amber-900/20 transition group-hover:scale-105">
          <Search className="h-6 w-6" />
        </span>
        <span className="text-sm font-semibold tracking-wide text-[var(--investigate)]">
          INVESTIGATE
        </span>
      </button>

      <button
        type="button"
        onClick={onTrust}
        className="focus-ring group flex flex-col items-center gap-2 rounded-[22px] border border-[var(--trust)]/30 bg-[var(--trust)]/10 px-3 py-4 transition hover:bg-[var(--trust)]/20 active:scale-[0.97]"
        aria-label="Trust AI answer. Keyboard right arrow."
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--trust)] text-[#062816] shadow-lg shadow-emerald-900/25 transition group-hover:scale-105">
          <Heart className="h-6 w-6 fill-current" />
        </span>
        <span className="text-sm font-semibold tracking-wide text-[var(--trust)]">
          TRUST
        </span>
      </button>
    </div>
  );
}
