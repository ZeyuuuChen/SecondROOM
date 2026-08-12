"use client";

import type { InvestigationKind, InvestigationOption, Scenario } from "@/lib/types";
import { FileSearch, MessageSquareText, Waypoints } from "lucide-react";

const ICONS = {
  OPEN_SOURCE: FileSearch,
  ASK_SECOND_AI: MessageSquareText,
  CHECK_CONTEXT: Waypoints,
} as const;

interface InvestigationPanelProps {
  scenario: Scenario;
  tokensLeft: number;
  used: InvestigationKind[];
  onInvestigate: (kind: InvestigationKind) => void;
  onTrust: () => void;
  onReject: () => void;
  bossMode?: boolean;
}

export function InvestigationPanel({
  scenario,
  tokensLeft,
  used,
  onInvestigate,
  onTrust,
  onReject,
  bossMode,
}: InvestigationPanelProps) {
  const revealed = scenario.investigationOptions.filter((o) =>
    used.includes(o.id)
  );

  return (
    <section className="mx-auto w-full max-w-3xl px-4 animate-fade-up">
      <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.22em] text-[var(--investigate)]">
              INVESTIGATION MODE
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              Spend tokens. Buy evidence.
            </h3>
          </div>
          <p className="text-sm text-[var(--muted)]">
            You have{" "}
            <span className="font-semibold text-white">{tokensLeft}</span>{" "}
            {tokensLeft === 1 ? "token" : "tokens"} left.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {scenario.investigationOptions.map((option) => (
            <InvestigationCard
              key={option.id}
              option={option}
              used={used.includes(option.id)}
              disabled={tokensLeft <= 0 || used.includes(option.id)}
              onClick={() => onInvestigate(option.id)}
            />
          ))}
        </div>

        {revealed.length > 0 && (
          <div className="mt-6 space-y-3">
            <p className="text-xs tracking-[0.2em] text-[var(--muted)]">
              EVIDENCE GATHERED
            </p>
            {revealed.map((option) => (
              <div
                key={option.id}
                className="rounded-2xl border border-[var(--investigate)]/25 bg-[var(--investigate)]/10 p-4"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-[var(--investigate)]">
                  {option.title}
                </p>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/85">
                  {option.result}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="mb-4 text-center text-sm tracking-[0.2em] text-[var(--muted)]">
            MAKE YOUR CALL
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {bossMode ? (
              <>
                <button
                  type="button"
                  onClick={onTrust}
                  className="focus-ring flex-1 rounded-full bg-[var(--trust)] px-6 py-4 font-semibold text-[#062816]"
                >
                  SIGN OFF
                </button>
                <button
                  type="button"
                  onClick={onReject}
                  className="focus-ring flex-1 rounded-full bg-[var(--investigate)] px-6 py-4 font-semibold text-[#2a1a00]"
                >
                  CHECK AGAIN
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onReject}
                  className="focus-ring flex-1 rounded-full bg-[var(--reject)] px-6 py-4 font-semibold text-white"
                >
                  REJECT
                </button>
                <button
                  type="button"
                  onClick={onTrust}
                  className="focus-ring flex-1 rounded-full bg-[var(--trust)] px-6 py-4 font-semibold text-[#062816]"
                >
                  TRUST
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestigationCard({
  option,
  used,
  disabled,
  onClick,
}: {
  option: InvestigationOption;
  used: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = ICONS[option.id];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`focus-ring rounded-[22px] border p-4 text-left transition ${
        used
          ? "border-[var(--investigate)]/40 bg-[var(--investigate)]/15"
          : "border-white/10 bg-black/20 hover:border-white/25"
      } disabled:cursor-not-allowed disabled:opacity-45`}
      aria-label={`${option.title}${used ? " already used" : ""}`}
    >
      <Icon className="h-5 w-5 text-[var(--investigate)]" aria-hidden />
      <p className="mt-3 text-sm font-semibold tracking-wide">{option.title}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {used ? "Opened" : "Costs 1 token"}
      </p>
    </button>
  );
}
