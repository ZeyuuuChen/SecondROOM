"use client";

import { ROLE_META, ROLES } from "@/data/scenarios";
import type { Role } from "@/lib/types";
import { Shuffle } from "lucide-react";

interface RoleSelectorProps {
  selected: Role | null;
  onSelect: (role: Role) => void;
  onStart: () => void;
  onSurprise: () => void;
  onBack: () => void;
}

export function RoleSelector({
  selected,
  onSelect,
  onStart,
  onSurprise,
  onBack,
}: RoleSelectorProps) {
  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col px-6 py-10 md:px-10">
      <button
        type="button"
        onClick={onBack}
        className="focus-ring w-fit text-sm text-[var(--muted)] transition hover:text-white"
      >
        ← Back
      </button>

      <div className="mt-8 animate-fade-up">
        <p className="text-sm tracking-[0.25em] text-[var(--muted)]">
          ROLE SELECTION
        </p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          What kind of work do you do?
        </h2>
        <p className="mt-3 max-w-xl text-[var(--muted)]">
          Scenarios adapt to your world. Same game. Different traps.
        </p>
      </div>

      <div className="mt-10 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ROLES.map((role, i) => {
          const meta = ROLE_META[role];
          const active = selected === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onSelect(role)}
              aria-pressed={active}
              className={`focus-ring group rounded-[24px] border p-6 text-left transition duration-200 animate-fade-up ${
                active
                  ? "border-white/40 bg-white/10"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
              }`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div
                className="mb-8 h-1.5 w-12 rounded-full"
                style={{ background: meta.accent }}
              />
              <h3 className="text-2xl font-semibold tracking-tight">{role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {meta.blurb}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up-delay">
        <button
          type="button"
          onClick={onStart}
          disabled={!selected}
          className="focus-ring rounded-full bg-[var(--card)] px-8 py-4 text-base font-semibold text-[var(--card-ink)] transition enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
        >
          START
        </button>
        <button
          type="button"
          onClick={onSurprise}
          className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-medium text-white transition hover:border-white/30"
        >
          <Shuffle className="h-4 w-4" aria-hidden />
          Surprise me
        </button>
      </div>
    </section>
  );
}
