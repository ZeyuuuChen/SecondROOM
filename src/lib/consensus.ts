import type {
  ClaimStatus,
  ReviewDecision,
  ReviewItem,
  ReviewerVote,
  UserReview,
} from "@/lib/types";

export function decisionScore(d: ReviewDecision): number {
  if (d === "AGREE") return 1;
  if (d === "UNCLEAR") return 0.5;
  return 0;
}

export function mergeVotes(
  item: ReviewItem,
  userReview?: UserReview
): ReviewerVote[] {
  const votes = [...item.presetVotes];
  if (userReview) {
    votes.push({
      reviewerId: "you",
      decision: userReview.decision,
      reason: userReview.reason,
    });
  }
  return votes;
}

export function humanConsensus(votes: ReviewerVote[]): number {
  if (votes.length === 0) return 0;
  const sum = votes.reduce((acc, v) => acc + decisionScore(v.decision), 0);
  return Math.round((sum / votes.length) * 100);
}

export function countDecisions(votes: ReviewerVote[]) {
  return {
    agree: votes.filter((v) => v.decision === "AGREE").length,
    unclear: votes.filter((v) => v.decision === "UNCLEAR").length,
    disagree: votes.filter((v) => v.decision === "DISAGREE").length,
  };
}

export function statusFromConsensus(
  consensus: number,
  aiConfidence: number
): ClaimStatus {
  if (consensus >= 75) return "CONFIRMED";
  if (consensus >= 50) return "NEEDS_REVIEW";
  if (aiConfidence >= 85 && consensus < 50) return "CONFLICT";
  return "NOT_CONFIRMED";
}

export function isMismatch(aiConfidence: number, consensus: number): boolean {
  return aiConfidence >= 85 && consensus < 50;
}

export function statusLabel(status: ClaimStatus): string {
  switch (status) {
    case "CONFIRMED":
      return "CONFIRMED";
    case "NEEDS_REVIEW":
      return "NEEDS REVIEW";
    case "CONFLICT":
      return "CONFLICT";
    case "NOT_CONFIRMED":
      return "NOT CONFIRMED";
  }
}
