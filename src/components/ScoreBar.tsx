"use client";

import { formatRound, formatTimer } from "@/lib/scoring";
import { useEffect, useState } from "react";

interface ScoreBarProps {
  round: number;
  totalRounds: number;
  durationSeconds: number;
  roundStartTime: number;
  tokens: number;
  maxTokens?: number;
  isDemo?: boolean;
  live?: boolean;
}

function LiveClock({
  start,
  duration,
}: {
  start: number;
  duration: number;
}) {
  const [left, setLeft] = useState(duration);

  useEffect(() => {
    const compute = () =>
      Math.max(
        0,
        duration - Math.floor(Math.max(0, Date.now() - start) / 1000)
      );
    const id = window.setInterval(() => {
      setLeft(compute());
    }, 1000);
    return () => window.clearInterval(id);
  }, [start, duration]);

  const urgent = left <= 10;

  return (
    <div
      className={`min-w-[5.5rem] rounded-2xl border px-4 py-2 text-center ${
        urgent
          ? "border-[var(--reject)]/50 bg-[var(--reject)]/10"
          : "border-white/10 bg-white/[0.03]"
      }`}
      aria-live="polite"
      aria-label={`Timer ${formatTimer(left)}`}
    >
      <p className="text-[10px] tracking-[0.2em] text-[var(--muted)]">TIMER</p>
      <p
        className={`text-2xl font-semibold tabular-nums ${
          urgent ? "text-[var(--reject)]" : ""
        }`}
      >
        {formatTimer(left)}
      </p>
    </div>
  );
}

export function ScoreBar({
  round,
  totalRounds,
  durationSeconds,
  roundStartTime,
  tokens,
  maxTokens = 5,
  isDemo,
  live = true,
}: ScoreBarProps) {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6">
      <div className="flex items-center gap-4">
        <p className="text-sm font-semibold tracking-[0.2em]">
          TRUST <span className="text-white/30">/</span>{" "}
          <span className="text-[var(--reject)]">TRAP</span>
        </p>
        {isDemo && (
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] tracking-[0.18em] text-[var(--accent)]">
            DEMO
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-5 md:gap-8">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-[var(--muted)]">
            ROUND
          </p>
          <p className="text-lg font-semibold tabular-nums">
            {formatRound(round)} / {formatRound(totalRounds)}
          </p>
        </div>

        {live ? (
          <LiveClock
            key={`${round}-${roundStartTime}`}
            start={roundStartTime}
            duration={durationSeconds}
          />
        ) : (
          <div className="min-w-[5.5rem] rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2 text-center">
            <p className="text-[10px] tracking-[0.2em] text-[var(--muted)]">
              TIMER
            </p>
            <p className="text-2xl font-semibold tabular-nums">
              {formatTimer(durationSeconds)}
            </p>
          </div>
        )}

        <div>
          <p className="text-[10px] tracking-[0.2em] text-[var(--muted)]">
            INVESTIGATION TOKENS
          </p>
          <div className="mt-1 flex gap-1.5" aria-label={`${tokens} tokens left`}>
            {Array.from({ length: maxTokens }).map((_, i) => (
              <span
                key={i}
                className={`h-3 w-3 rounded-full ${
                  i < tokens ? "bg-[var(--investigate)]" : "bg-white/15"
                }`}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] tracking-[0.2em] text-[var(--muted)]">
            PROGRESS
          </p>
          <p className="text-lg font-semibold tabular-nums">
            {round} / {totalRounds}
          </p>
        </div>
      </div>
    </header>
  );
}
