"use client";

import type { Meeting } from "@/lib/types";

interface MeetingOverviewProps {
  meeting: Meeting;
  onEnter: () => void;
  onBack: () => void;
}

export function MeetingOverview({
  meeting,
  onEnter,
  onBack,
}: MeetingOverviewProps) {
  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col px-6 py-10 md:px-10">
      <button
        type="button"
        onClick={onBack}
        className="focus-ring w-fit text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
      >
        ← The first room
      </button>

      <div className="mt-12 animate-fade-up">
        <p className="text-[11px] tracking-[0.22em] text-[var(--muted)]">
          FIRST ROOM
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
          {meeting.title.toUpperCase()}
        </h2>
        <p className="mt-4 text-sm tracking-[0.14em] text-[var(--muted)]">
          {meeting.date.toUpperCase()} · {meeting.durationMin} MIN ·{" "}
          {meeting.participantCount} PEOPLE
        </p>
        <p className="mt-8 max-w-md text-xl leading-snug text-[var(--foreground)]/85">
          This meeting produced
          <br />
          {meeting.decisionsCount} decisions worth checking.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4 animate-fade-up-delay">
        <Stat n={meeting.decisionsCount} label="DECISIONS" />
        <Stat n={meeting.factsCount} label="FACTS" />
        <Stat n={meeting.actionsCount} label="ACTIONS" />
        <Stat n={meeting.openQuestionsCount} label="OPEN QUESTIONS" />
      </div>

      <div className="mt-10 rounded-sm border border-[var(--unclear)]/30 bg-white px-5 py-4 shadow-sm">
        <p className="text-xs tracking-[0.2em] text-[var(--unclear)]">
          YOU WEREN&apos;T THERE
        </p>
        <p className="mt-2 text-sm text-[var(--foreground)]/80">
          You can still have a say.
        </p>
      </div>

      <button
        type="button"
        onClick={onEnter}
        className="focus-ring mt-12 w-fit rounded-sm bg-[var(--foreground)] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-[var(--background)]"
      >
        ENTER THE SECOND ROOM →
      </button>
    </section>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div>
      <p className="text-5xl font-semibold tracking-tight tabular-nums md:text-6xl">
        {String(n).padStart(2, "0")}
      </p>
      <p className="mt-2 text-[11px] tracking-[0.2em] text-[var(--muted)]">
        {label}
      </p>
    </div>
  );
}
