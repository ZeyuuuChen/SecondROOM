"use client";

import { MEETINGS } from "@/data/meetings";
import type { Meeting } from "@/lib/types";

interface MeetingSelectorProps {
  onSelect: (meeting: Meeting) => void;
  onBack: () => void;
}

export function MeetingSelector({ onSelect, onBack }: MeetingSelectorProps) {
  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-4xl flex-col px-6 py-10 md:px-10">
      <button
        type="button"
        onClick={onBack}
        className="focus-ring w-fit text-sm text-[var(--muted)] transition hover:text-[var(--foreground)]"
      >
        ← Back
      </button>

      <div className="mt-10 animate-fade-up">
        <div className="wordmark text-xs tracking-[0.12em]">
          <span>SECOND</span>
          <span>ROOM</span>
        </div>
        <h2 className="mt-8 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
          THE FIRST ROOM
        </h2>
        <p className="mt-3 text-[var(--muted)]">
          Meetings waiting to be reviewed.
        </p>
      </div>

      <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {MEETINGS.map((m, i) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelect(m)}
            className="focus-ring group flex w-full flex-col gap-4 py-8 text-left transition hover:bg-white md:flex-row md:items-end md:justify-between animate-fade-up"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {m.title.toUpperCase()}
              </h3>
              <p className="mt-3 text-sm tracking-[0.12em] text-[var(--muted)]">
                {m.date.toUpperCase()} · {m.durationMin} MIN ·{" "}
                {m.participantCount} PEOPLE
              </p>
              <p className="mt-3 text-sm text-[var(--muted)]">
                {m.decisionsCount} decisions · {m.factsCount} facts ·{" "}
                {m.actionsCount} actions
              </p>
            </div>
            <p className="text-sm font-semibold tracking-[0.16em] text-[var(--foreground)]/80 transition group-hover:translate-x-1">
              {m.status} →
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
