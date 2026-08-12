"use client";

import { ProjectBrief } from "@/components/ProjectBrief";
import { useState } from "react";

interface LandingProps {
  onEnter: () => void;
  onDemo: () => void;
}

export function Landing({ onEnter, onDemo }: LandingProps) {
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden px-6 py-8 md:px-12 lg:px-16">
      <header className="relative z-10 flex items-center justify-between gap-4 animate-fade-up">
        <div className="wordmark text-sm tracking-[0.08em]">
          <span>SECOND</span>
          <span>ROOM</span>
        </div>
        <button
          type="button"
          onClick={() => setBriefOpen(true)}
          className="focus-ring rounded-sm border border-[var(--border)] bg-white/80 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
        >
          PROJECT BRIEF
        </button>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <h1 className="max-w-xl text-[clamp(2.8rem,7vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
            THE MEETING
            <br />
            DOESN&apos;T END
            <br />
            WHEN THE MEETING ENDS.
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-[var(--muted)]">
            AI can summarize a meeting.
            <br />
            But what happens when someone
            <br />
            who wasn&apos;t there wants to check it?
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onEnter}
              className="focus-ring rounded-sm bg-[var(--foreground)] px-7 py-4 text-sm font-semibold tracking-[0.14em] text-[var(--background)] transition hover:opacity-90"
            >
              ENTER THE SECOND ROOM
            </button>
            <button
              type="button"
              onClick={onDemo}
              className="focus-ring rounded-sm border border-[var(--border)] bg-white px-6 py-4 text-sm font-medium tracking-[0.14em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
            >
              TRY THE DEMO
            </button>
          </div>
          <p className="mt-10 text-sm tracking-wide text-[var(--muted)]">
            You weren&apos;t there.
            <br />
            You can still have a say.
          </p>
        </div>

        <div className="relative mx-auto hidden h-[420px] w-full max-w-lg lg:block animate-fade-up-delay">
          <div className="absolute inset-y-0 left-0 w-[46%] border border-[var(--border)] bg-white/90 p-5 shadow-sm">
            <p className="text-[10px] tracking-[0.22em] text-[var(--muted)]">
              FIRST ROOM
            </p>
            <div className="mt-8 space-y-5 text-[12px] leading-relaxed text-[var(--muted)]">
              <Voice
                name="ALEXANDER"
                t="01:24"
                text="September could be our target."
              />
              <Voice
                name="MARIA"
                t="01:25"
                text="I'm not sure we're ready."
              />
              <Voice
                name="DAVID"
                t="01:26"
                text="Only if legal clears it."
              />
            </div>
          </div>

          <div className="threshold-line absolute inset-y-8 left-1/2 w-px -translate-x-1/2 bg-[var(--accent)]" />

          <div className="absolute inset-y-0 right-0 w-[46%] border border-[var(--accent)]/25 bg-[var(--surface-2)] p-5 shadow-sm">
            <p className="text-[10px] tracking-[0.22em] text-[var(--accent)]">
              SECOND ROOM
            </p>
            <div className="mt-10 space-y-4 text-[11px] font-semibold tracking-[0.2em] text-[var(--foreground)]/75">
              <p>DECISION</p>
              <p>EVIDENCE</p>
              <p>REVIEW</p>
              <p>CONSENSUS</p>
            </div>
          </div>
        </div>
      </div>

      <ProjectBrief open={briefOpen} onClose={() => setBriefOpen(false)} />
    </section>
  );
}

function Voice({
  name,
  t,
  text,
}: {
  name: string;
  t: string;
  text: string;
}) {
  return (
    <div>
      <p className="tracking-[0.16em]">
        {name} <span className="text-[var(--muted)]/70">{t}</span>
      </p>
      <p className="mt-1 text-[var(--foreground)]/75">“{text}”</p>
    </div>
  );
}
