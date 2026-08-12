"use client";

import { ConsensusView } from "@/components/ConsensusView";
import { EvidencePanel } from "@/components/EvidencePanel";
import { FinalSummary } from "@/components/FinalSummary";
import { Landing } from "@/components/Landing";
import { MeetingOverview } from "@/components/MeetingOverview";
import { MeetingSelector } from "@/components/MeetingSelector";
import { MeetingTruth } from "@/components/MeetingTruth";
import { ReasonPrompt } from "@/components/ReasonPrompt";
import { ReviewActions } from "@/components/ReviewActions";
import { ReviewCard } from "@/components/ReviewCard";
import { RoomThreshold } from "@/components/RoomThreshold";
import { SecondRoomHome } from "@/components/SecondRoomHome";
import { DEMO_MEETING_ID, getMeeting } from "@/data/meetings";
import { getReviewItems } from "@/data/reviewItems";
import { buildTruth, impactStats } from "@/lib/meetingTruth";
import {
  advanceAfterResult,
  createInitialState,
  recordReview,
} from "@/lib/review";
import type { Meeting, ReviewDecision } from "@/lib/types";
import { useCallback, useEffect, useMemo, useState } from "react";

export function SecondRoomApp() {
  const [state, setState] = useState(createInitialState);
  const [pendingDecision, setPendingDecision] =
    useState<ReviewDecision | null>(null);

  const meeting = state.meetingId ? getMeeting(state.meetingId) : null;
  const items = useMemo(
    () => (meeting ? getReviewItems(meeting.reviewItemIds) : []),
    [meeting]
  );
  const current = items[state.currentIndex] ?? null;
  const truth = useMemo(
    () => buildTruth(items, state.userReviews),
    [items, state.userReviews]
  );
  const stats = useMemo(
    () => impactStats(truth, state.userReviews),
    [truth, state.userReviews]
  );

  const openMeeting = (m: Meeting) => {
    setState({
      ...createInitialState(),
      phase: "overview",
      meetingId: m.id,
    });
  };

  const commit = useCallback(
    (decision: ReviewDecision, reason?: string) => {
      if (!current) return;
      setPendingDecision(null);
      setState((s) => recordReview(s, current.id, decision, reason));
    },
    [current]
  );

  const requestDecision = useCallback(
    (decision: ReviewDecision) => {
      if (decision === "AGREE") {
        commit("AGREE");
        return;
      }
      setPendingDecision(decision);
    },
    [commit]
  );

  useEffect(() => {
    if (state.phase !== "review" && state.phase !== "itemResult") return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Escape") {
        setState((s) => ({ ...s, evidenceOpen: false }));
        return;
      }
      if (e.key === "e" || e.key === "E") {
        setState((s) => ({ ...s, evidenceOpen: true }));
        return;
      }
      if (state.phase !== "review") return;
      if (e.key === "ArrowLeft") requestDecision("DISAGREE");
      if (e.key === "ArrowRight") requestDecision("AGREE");
      if (e.key === "ArrowDown") requestDecision("UNCLEAR");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [requestDecision, state.phase]);

  if (state.phase === "landing") {
    return (
      <Landing
        onEnter={() => setState((s) => ({ ...s, phase: "select" }))}
        onDemo={() => {
          const m = getMeeting(DEMO_MEETING_ID);
          if (m) openMeeting(m);
        }}
      />
    );
  }

  if (state.phase === "select") {
    return (
      <MeetingSelector
        onSelect={openMeeting}
        onBack={() => setState(createInitialState())}
      />
    );
  }

  if (!meeting) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center text-[var(--muted)]">
        Meeting not found.
      </div>
    );
  }

  if (state.phase === "overview") {
    return (
      <MeetingOverview
        meeting={meeting}
        onEnter={() => setState((s) => ({ ...s, phase: "threshold" }))}
        onBack={() => setState((s) => ({ ...s, phase: "select" }))}
      />
    );
  }

  if (state.phase === "threshold") {
    return (
      <RoomThreshold
        onDone={() => setState((s) => ({ ...s, phase: "secondRoom" }))}
      />
    );
  }

  if (state.phase === "secondRoom") {
    return (
      <SecondRoomHome
        meeting={meeting}
        onStart={() =>
          setState((s) => ({
            ...s,
            phase: "review",
            currentIndex: 0,
            userReviews: [],
            streak: 0,
          }))
        }
      />
    );
  }

  if (state.phase === "itemResult" && current) {
    const userReview = state.userReviews.find((r) => r.itemId === current.id);
    if (!userReview) return null;
    return (
      <>
        <ConsensusView
          item={current}
          userReview={userReview}
          onContinue={() =>
            setState((s) => advanceAfterResult(s, items.length))
          }
          onOpenEvidence={() =>
            setState((s) => ({ ...s, evidenceOpen: true }))
          }
        />
        <EvidencePanel
          item={current}
          open={state.evidenceOpen}
          onClose={() => setState((s) => ({ ...s, evidenceOpen: false }))}
        />
      </>
    );
  }

  if (state.phase === "truth") {
    return (
      <MeetingTruth
        meeting={meeting}
        truth={truth}
        onContinue={() => setState((s) => ({ ...s, phase: "final" }))}
      />
    );
  }

  if (state.phase === "final") {
    return (
      <FinalSummary
        meeting={meeting}
        stats={stats}
        onAgain={() => setState((s) => ({ ...s, phase: "select" }))}
      />
    );
  }

  if (!current) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center">
        No claims to review.
      </div>
    );
  }

  return (
    <div className="flex min-h-[100dvh] flex-col pb-10">
      <header className="mx-auto flex w-full max-w-5xl items-start justify-between gap-4 px-6 py-6">
        <div>
          <div className="wordmark text-[11px] tracking-[0.12em]">
            <span>SECOND</span>
            <span>ROOM</span>
          </div>
          <p className="mt-3 text-[10px] tracking-[0.18em] text-[var(--muted)]">
            {meeting.title.toUpperCase()}
          </p>
        </div>
        <ClaimStrip index={state.currentIndex} total={items.length} />
      </header>

      <p className="mx-auto max-w-xl px-6 text-center text-sm text-[var(--muted)]">
        Would you sign off on this?
      </p>

      <div className="flex flex-1 items-center px-4 py-5">
        <ReviewCard
          key={current.id}
          item={current}
          index={state.currentIndex}
          total={items.length}
          onOpenEvidence={() =>
            setState((s) => ({ ...s, evidenceOpen: true }))
          }
          onSwipe={(intent) => requestDecision(intent)}
        />
      </div>

      <ReviewActions
        onDisagree={() => requestDecision("DISAGREE")}
        onUnclear={() => requestDecision("UNCLEAR")}
        onAgree={() => requestDecision("AGREE")}
      />
      <p className="mt-4 text-center text-[10px] tracking-[0.18em] text-[var(--muted)]">
        ← DISAGREE · ↓ UNCLEAR · → AGREE · E EVIDENCE
      </p>

      <EvidencePanel
        item={current}
        open={state.evidenceOpen}
        onClose={() => setState((s) => ({ ...s, evidenceOpen: false }))}
      />

      {pendingDecision && (
        <ReasonPrompt
          kind={pendingDecision}
          onSkip={() => commit(pendingDecision)}
          onSelect={(reason) => commit(pendingDecision, reason)}
        />
      )}
    </div>
  );
}

function ClaimStrip({ index, total }: { index: number; total: number }) {
  return (
    <div className="text-right">
      <p className="font-mono text-sm tracking-[0.12em]">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <div className="mt-2 flex justify-end gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-1 w-2 ${
              i === index
                ? "bg-[var(--foreground)]"
                : i < index
                  ? "bg-[var(--foreground)]/35"
                  : "bg-[var(--foreground)]/12"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
