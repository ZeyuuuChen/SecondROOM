"use client";

import { REVIEWERS } from "@/data/reviewers";
import {
  countDecisions,
  humanConsensus,
  isMismatch,
  mergeVotes,
  statusFromConsensus,
  statusLabel,
} from "@/lib/consensus";
import type { ReviewDecision, ReviewItem, UserReview } from "@/lib/types";

interface ConsensusViewProps {
  item: ReviewItem;
  userReview: UserReview;
  onContinue: () => void;
  onOpenEvidence: () => void;
}

const MARK: Record<ReviewDecision, string> = {
  AGREE: "✓",
  UNCLEAR: "?",
  DISAGREE: "×",
};

const FLASH: Record<ReviewDecision, string> = {
  AGREE: "CONFIRMED",
  DISAGREE: "CHALLENGED",
  UNCLEAR: "NEEDS CONTEXT",
};

export function ConsensusView({
  item,
  userReview,
  onContinue,
  onOpenEvidence,
}: ConsensusViewProps) {
  const votes = mergeVotes(item, userReview);
  const counts = countDecisions(votes);
  const consensus = humanConsensus(votes);
  const status = statusFromConsensus(consensus, item.aiConfidence);
  const mismatch = isMismatch(item.aiConfidence, consensus);

  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-10 animate-fade-up">
      <p className="text-[11px] tracking-[0.22em] text-[var(--muted)]">
        {FLASH[userReview.decision]}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
        What did everyone think?
      </h2>
      <p className="mt-3 max-w-lg text-[var(--muted)]">{item.title}</p>

      {mismatch ? (
        <div className="mt-10 border border-[var(--border)] bg-white px-6 py-10 text-center shadow-sm">
          <div className="flex items-end justify-center gap-8 md:gap-12">
            <div>
              <p className="text-6xl font-semibold tracking-tight md:text-7xl">
                {item.aiConfidence}%
              </p>
              <p className="mt-2 text-[11px] tracking-[0.2em] text-[var(--ai)]">
                AI CONFIDENCE
              </p>
            </div>
            <p className="mb-4 text-3xl text-[var(--muted)]">≠</p>
            <div>
              <p className="text-6xl font-semibold tracking-tight md:text-7xl">
                {consensus}%
              </p>
              <p className="mt-2 text-[11px] tracking-[0.2em] text-[var(--disagree)]">
                HUMAN CONSENSUS
              </p>
            </div>
          </div>
          <p className="mt-8 text-sm tracking-[0.14em] text-[var(--unclear)]">
            HIGH AI CONFIDENCE.
            <br />
            LOW HUMAN AGREEMENT.
          </p>
          <p className="mt-4 text-xs tracking-[0.18em] text-[var(--muted)]">
            {statusLabel(status)}
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 border border-[var(--border)] bg-white p-6 shadow-sm">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[var(--muted)]">
              AI
            </p>
            <p className="mt-1 text-4xl font-semibold">{item.aiConfidence}%</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[var(--muted)]">
              HUMANS
            </p>
            <p className="mt-1 text-4xl font-semibold">{consensus}%</p>
          </div>
        </div>
      )}

      <div className="mt-8 space-y-3 text-sm">
        <Row label="AGREE" value={counts.agree} mark="✓" />
        <Row label="UNCLEAR" value={counts.unclear} mark="?" />
        <Row label="DISAGREE" value={counts.disagree} mark="×" />
      </div>

      <ul className="mt-8 space-y-3 border-t border-[var(--border)] pt-6">
        {votes.map((v) => {
          const r = REVIEWERS.find((x) => x.id === v.reviewerId);
          return (
            <li
              key={v.reviewerId}
              className="flex items-center justify-between text-sm tracking-[0.08em]"
            >
              <span className="uppercase text-[var(--muted)]">
                {r?.name ?? v.reviewerId}
              </span>
              <span className="text-lg">{MARK[v.decision]}</span>
            </li>
          );
        })}
      </ul>

      {!mismatch && consensus < 60 && (
        <p className="mt-6 text-sm text-[var(--unclear)]">People don&apos;t agree.</p>
      )}

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onOpenEvidence}
          className="focus-ring flex-1 border border-[var(--border)] px-6 py-3 text-sm font-semibold tracking-[0.14em]"
        >
          SHOW EVIDENCE →
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="focus-ring flex-1 bg-[var(--foreground)] px-6 py-3 text-sm font-semibold tracking-[0.14em] text-[var(--background)]"
        >
          CONTINUE
        </button>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  mark,
}: {
  label: string;
  value: number;
  mark: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
      <span className="tracking-[0.16em] text-[var(--muted)]">
        {mark} {label}
      </span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
