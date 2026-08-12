"use client";

import type { DecisionRecord, Scenario } from "@/lib/types";

interface ResultRevealProps {
  scenario: Scenario;
  result: DecisionRecord;
  onContinue: () => void;
}

export function ResultReveal({
  scenario,
  result,
  onContinue,
}: ResultRevealProps) {
  const bossWin = scenario.isBoss && result.correct;
  const bossLose = scenario.isBoss && !result.correct;

  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col justify-center px-4 animate-fade-up">
      <div className="card-surface p-8 md:p-10">
        <p className="text-xs font-semibold tracking-[0.22em] text-black/40">
          ROUND {String(result.round).padStart(2, "0")} RESULT
        </p>

        <h2
          className={`mt-4 text-4xl font-semibold tracking-tight md:text-5xl ${
            result.correct ? "text-[#178a4a]" : "text-[var(--reject)]"
          }`}
        >
          {bossWin
            ? "GOOD CATCH."
            : bossLose
              ? "Looks right. Wasn't."
              : result.correct
                ? "Solid call."
                : "Trap sprung."}
        </h2>

        <p className="mt-4 text-lg leading-relaxed text-black/65">
          {scenario.explanation}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 rounded-[20px] bg-black/[0.04] p-5">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-black/40">
              YOUR MOVE
            </p>
            <p className="mt-1 text-xl font-semibold">{result.action}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.18em] text-black/40">POINTS</p>
            <p
              className={`mt-1 text-xl font-semibold ${
                result.points >= 0 ? "text-[#178a4a]" : "text-[var(--reject)]"
              }`}
            >
              {result.points >= 0 ? "+" : ""}
              {result.points}
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.18em] text-black/40">
              TRAP TYPE
            </p>
            <p className="mt-1 text-sm font-medium">
              {scenario.trapType.replaceAll("_", " ")}
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.18em] text-black/40">
              INVESTIGATED
            </p>
            <p className="mt-1 text-sm font-medium">
              {result.investigated ? "Yes" : "No"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="focus-ring mt-8 w-full rounded-full bg-[var(--card-ink)] px-6 py-4 text-base font-semibold text-white transition hover:opacity-90"
        >
          {scenario.isBoss ? "SEE YOUR PROFILE" : "NEXT ROUND"}
        </button>
      </div>
    </section>
  );
}
