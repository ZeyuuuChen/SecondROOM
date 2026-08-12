"use client";

import type { Meeting } from "@/lib/types";

interface SecondRoomHomeProps {
  meeting: Meeting;
  onStart: () => void;
}

export function SecondRoomHome({ meeting, onStart }: SecondRoomHomeProps) {
  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-4xl flex-col justify-center px-6 py-12 md:px-10">
      <div className="animate-fade-up">
        <div className="wordmark text-xs tracking-[0.12em]">
          <span>SECOND</span>
          <span>ROOM</span>
        </div>
        <p className="mt-6 text-[11px] tracking-[0.2em] text-[var(--muted)]">
          {meeting.title.toUpperCase()}
        </p>
        <h2 className="mt-8 max-w-2xl text-3xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-5xl">
          {meeting.claimsCount} things worth checking.
          <br />
          {meeting.decisionsCount} became decisions.
          <br />
          Not all of them are as clear as they look.
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-3 gap-8 animate-fade-up-delay">
        <Stat n={meeting.claimsCount} label="CLAIMS TO REVIEW" />
        <Stat n={meeting.decisionsCount} label="DECISIONS" />
        <Stat n={3} label="POTENTIAL CONFLICTS" />
      </div>

      <button
        type="button"
        onClick={onStart}
        className="focus-ring mt-14 w-fit rounded-sm bg-[var(--foreground)] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-[var(--background)]"
      >
        START REVIEW →
      </button>
    </section>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div>
      <p className="text-4xl font-semibold tracking-tight tabular-nums md:text-5xl">
        {String(n).padStart(2, "0")}
      </p>
      <p className="mt-2 text-[10px] tracking-[0.18em] text-[var(--muted)]">
        {label}
      </p>
    </div>
  );
}
