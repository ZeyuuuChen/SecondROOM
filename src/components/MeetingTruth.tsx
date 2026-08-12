"use client";

import { DecisionMap } from "@/components/DecisionMap";
import { DecisionTimeline } from "@/components/DecisionTimeline";
import { REVIEWERS } from "@/data/reviewers";
import { statusLabel } from "@/lib/consensus";
import type { TruthItem } from "@/lib/meetingTruth";
import type { ClaimStatus, Meeting } from "@/lib/types";

interface MeetingTruthProps {
  meeting: Meeting;
  truth: TruthItem[];
  onContinue: () => void;
}

export function MeetingTruth({ meeting, truth, onContinue }: MeetingTruthProps) {
  const decisions = truth.filter((t) => t.item.type === "DECISION");
  const centerpiece =
    decisions.find((d) => d.item.isCenterpiece) ?? decisions[0];
  const groups: { status: ClaimStatus; label: string; mark: string }[] = [
    { status: "CONFIRMED", label: "CONFIRMED", mark: "✓" },
    { status: "NEEDS_REVIEW", label: "NEEDS REVIEW", mark: "⚠" },
    { status: "CONFLICT", label: "CHALLENGED", mark: "×" },
    { status: "NOT_CONFIRMED", label: "CHALLENGED", mark: "×" },
  ];

  const shown = new Set<string>();

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12 md:px-10">
      <div className="animate-fade-up">
        <p className="text-[11px] tracking-[0.22em] text-[var(--muted)]">
          MEETING TRUTH
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
          What survived review?
        </h2>
      </div>

      <div className="mt-12 space-y-10">
        {groups.map((g) => {
          const list = decisions.filter((d) => {
            if (g.status === "CONFLICT" || g.status === "NOT_CONFIRMED") {
              return (
                (d.status === "CONFLICT" || d.status === "NOT_CONFIRMED") &&
                !shown.has(d.item.id)
              );
            }
            return d.status === g.status && !shown.has(d.item.id);
          });
          list.forEach((d) => shown.add(d.item.id));
          if (list.length === 0) return null;
          return (
            <div key={g.label + g.status} className="animate-fade-up">
              <p className="text-[11px] tracking-[0.2em] text-[var(--muted)]">
                {g.mark} {g.label}
              </p>
              <div className="mt-4 space-y-4">
                {list.map((d) => (
                  <article
                    key={d.item.id}
                    className="border border-[var(--border)] bg-white px-5 py-5 shadow-sm"
                  >
                    <h3 className="text-xl font-semibold tracking-tight">
                      {d.item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[var(--muted)]">
                      {d.item.aiConfidence}% AI · {d.consensus}% HUMAN ·{" "}
                      {statusLabel(d.status)}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <DecisionMap items={truth} />
        {centerpiece && <DecisionTimeline item={centerpiece} />}
      </div>

      {meeting.postMeetingNote && (
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="border border-[var(--border)] bg-white p-6 shadow-sm">
            <p className="text-[10px] tracking-[0.22em] text-[var(--muted)]">
              WHO WASN&apos;T IN THE ROOM?
            </p>
            <h3 className="mt-4 text-3xl font-semibold">
              {REVIEWERS.find((r) => r.id === "sophie")?.name.toUpperCase() ??
                "LEGAL"}
            </h3>
            <p className="mt-2 text-[var(--muted)]">wasn&apos;t in the meeting.</p>
            <p className="mt-6 text-sm leading-relaxed text-[var(--foreground)]/80">
              Reviewed afterwards.
              <br />
              Raised a concern.
            </p>
          </div>
          <div className="border border-[var(--unclear)]/30 bg-[var(--unclear)]/8 p-6">
            <p className="text-[10px] tracking-[0.22em] text-[var(--unclear)]">
              NEW SIGNAL
            </p>
            <h3 className="mt-4 text-2xl font-semibold leading-snug">
              {meeting.postMeetingNote.concern}
            </h3>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Related decision: Launch in Germany
              <br />
              Impact: {meeting.postMeetingNote.impact}
            </p>
            <p className="mt-6 text-sm">
              The meeting ended. The decision didn&apos;t.
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onContinue}
        className="focus-ring mt-12 bg-[var(--foreground)] px-8 py-4 text-sm font-semibold tracking-[0.16em] text-[var(--background)]"
      >
        CONTINUE →
      </button>
    </section>
  );
}
