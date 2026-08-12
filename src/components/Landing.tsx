"use client";

import { Clock3, Coins, Layers3 } from "lucide-react";

interface LandingProps {
  onStart: () => void;
  onDemo: () => void;
  onHowItWorks: () => void;
}

export function Landing({ onStart, onDemo, onHowItWorks }: LandingProps) {
  return (
    <section className="relative flex min-h-[100dvh] flex-col px-6 py-8 md:px-12 lg:px-16">
      <header className="flex items-center justify-between animate-fade-up">
        <p className="text-sm tracking-[0.28em] text-[var(--muted)]">
          CLAUDE COMMUNITY IMPACT LAB · MUNICH
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onHowItWorks}
            className="focus-ring rounded-full border border-white/15 px-4 py-2 text-sm text-[var(--muted)] transition hover:border-white/30 hover:text-white"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={onDemo}
            className="focus-ring rounded-full bg-white/10 px-4 py-2 text-sm font-medium tracking-wide text-white transition hover:bg-white/15"
            aria-label="Start demo mode"
          >
            DEMO
          </button>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="animate-fade-up">
          <h1 className="text-[clamp(3.4rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
            TRUST{" "}
            <span className="text-white/25">/</span>{" "}
            <span className="text-[var(--reject)]">TRAP</span>
          </h1>
          <p className="mt-6 max-w-xl text-2xl font-medium tracking-tight text-white/90 md:text-3xl">
            How much should you trust AI at work?
          </p>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--muted)]">
            AI can generate an answer in seconds.
            <br />
            Knowing whether you should trust it can take much longer.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="focus-ring rounded-full bg-[var(--card)] px-8 py-4 text-base font-semibold tracking-wide text-[var(--card-ink)] transition hover:scale-[1.02] active:scale-[0.98]"
            >
              START THE GAME
            </button>
            <p className="text-sm tracking-[0.18em] text-[var(--muted)]">
              TRACK: TRUST, BUT CHECK
            </p>
          </div>

          <ul className="mt-10 flex flex-wrap gap-6 text-sm text-[var(--muted)]">
            <li className="flex items-center gap-2">
              <Clock3 className="h-4 w-4" aria-hidden />
              3–5 min
            </li>
            <li className="flex items-center gap-2">
              <Coins className="h-4 w-4" aria-hidden />
              5 investigation tokens
            </li>
            <li className="flex items-center gap-2">
              <Layers3 className="h-4 w-4" aria-hidden />
              AI-generated workplace scenarios
            </li>
          </ul>
        </div>

        <div className="animate-fade-up-delay relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-white/10 to-transparent blur-2xl" />
          <div className="card-surface relative noise p-7 md:p-8">
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.22em] text-black/45">
              <span>PREVIEW</span>
              <span>AI SAYS</span>
            </div>
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight">
              “Revenue increased 20% last year.”
            </p>
            <div className="mt-8 flex items-end justify-between border-t border-black/10 pt-5">
              <div>
                <p className="text-xs tracking-[0.2em] text-black/40">
                  CONFIDENCE
                </p>
                <p className="mt-1 text-4xl font-semibold tracking-tight">94%</p>
              </div>
              <p className="max-w-[10rem] text-right text-xs leading-relaxed text-black/45">
                Looks clean. Is it trustworthy?
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-[var(--reject)]/12 px-3 py-3 text-center text-xs font-semibold tracking-wide text-[var(--reject)]">
                REJECT
              </div>
              <div className="rounded-2xl bg-[var(--investigate)]/15 px-3 py-3 text-center text-xs font-semibold tracking-wide text-[#b87800]">
                INVESTIGATE
              </div>
              <div className="rounded-2xl bg-[var(--trust)]/15 px-3 py-3 text-center text-xs font-semibold tracking-wide text-[#178a4a]">
                TRUST
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
