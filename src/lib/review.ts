import type { AppState, ReviewDecision, UserReview } from "@/lib/types";

export function createInitialState(): AppState {
  return {
    phase: "landing",
    meetingId: null,
    currentIndex: 0,
    userReviews: [],
    evidenceOpen: false,
    lastDecision: null,
    streak: 0,
    reasonPrompt: null,
  };
}

export function recordReview(
  state: AppState,
  itemId: string,
  decision: ReviewDecision,
  reason?: string
): AppState {
  const existing = state.userReviews.filter((r) => r.itemId !== itemId);
  const review: UserReview = { itemId, decision, reason };
  const streak =
    decision === "AGREE" || decision === "UNCLEAR" || decision === "DISAGREE"
      ? state.streak + 1
      : state.streak;

  return {
    ...state,
    userReviews: [...existing, review],
    lastDecision: decision,
    streak,
    reasonPrompt: null,
    evidenceOpen: false,
    phase: "itemResult",
  };
}

export function advanceAfterResult(
  state: AppState,
  totalItems: number
): AppState {
  const next = state.currentIndex + 1;
  if (next >= totalItems) {
    return { ...state, phase: "truth", lastDecision: null };
  }
  return {
    ...state,
    phase: "review",
    currentIndex: next,
    lastDecision: null,
    evidenceOpen: false,
  };
}
