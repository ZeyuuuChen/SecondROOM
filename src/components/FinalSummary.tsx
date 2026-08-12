"use client";

import type { impactStats } from "@/lib/meetingTruth";
import type { Meeting } from "@/lib/types";

interface FinalSummaryProps {
  meeting: Meeting;
  stats: ReturnType<typeof impactStats>;
  onAgain: () => void;
}

export function FinalSummary({ meeting, stats, onAgain }: FinalSummaryProps) {
  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col justify-center px-6 py-12">
      <div className="animate-fade-up">
        <p className="text-[11px] tracking-[0.22em] text-[var(--muted)]">
          MEETING REVIEW COMPLETE
        </p>
        <p className="mt-3 text-sm text-[var(--muted)]">{meeting.title}</p>

        <div className="mt-10 grid grid-cols-3 gap-6">
          <Stat n={stats.reviewed} label="CLAIMS REVIEWED" />
          <Stat n={stats.issues} label="ISSUES FOUND" />
          <Stat n={stats.changed} label="DECISIONS CHANGED" />
        </div>

        <p className="mt-12 text-sm tracking-[0.14em] text-[var(--muted)]">
          AI SUMMARY
          <br />↓
          <br />
          HUMAN REVIEW
          <br />↓
          <br />
          EVIDENCE
          <br />↓
          <br />
          MEETING TRUTH
        </p>

        <h2 className="mt-12 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl">
          THE MEETING ENDED.
          <br />
          THE DECISION DIDN&apos;T.
        </h2>

        <div className="mt-10 wordmark text-sm tracking-[0.1em]">
          <span>SECOND</span>
          <span>ROOM</span>
        </div>
        <p className="mt-4 text-[var(--muted)]">
          The meeting doesn&apos;t end when the meeting ends.
        </p>

        <button
          type="button"
          onClick={onAgain}
          className="focus-ring mt-10 bg-[var(--foreground)] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-[var(--background)]"
        >
          REVIEW ANOTHER MEETING
        </button>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div>
      <p className="text-4xl font-semibold tracking-tight tabular-nums md:text-5xl">
        {String(n).padStart(2, "0")}
      </p>
      <p className="mt-2 text-[10px] tracking-[0.16em] text-[var(--muted)]">
        {label}
      </p>
    </div>
  );
}
