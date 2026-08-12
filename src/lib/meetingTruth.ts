import {
  countDecisions,
  humanConsensus,
  isMismatch,
  mergeVotes,
  statusFromConsensus,
} from "@/lib/consensus";
import type {
  ClaimStatus,
  ReviewItem,
  ReviewerVote,
  UserReview,
} from "@/lib/types";

export interface TruthItem {
  item: ReviewItem;
  votes: ReviewerVote[];
  consensus: number;
  status: ClaimStatus;
  mismatch: boolean;
  counts: ReturnType<typeof countDecisions>;
}

export function buildTruth(
  items: ReviewItem[],
  userReviews: UserReview[]
): TruthItem[] {
  const byId = new Map(userReviews.map((r) => [r.itemId, r]));
  return items.map((item) => {
    const votes = mergeVotes(item, byId.get(item.id));
    const consensus = humanConsensus(votes);
    const status = statusFromConsensus(consensus, item.aiConfidence);
    return {
      item,
      votes,
      consensus,
      status,
      mismatch: isMismatch(item.aiConfidence, consensus),
      counts: countDecisions(votes),
    };
  });
}

export function impactStats(truth: TruthItem[], userReviews: UserReview[]) {
  const reviewed = userReviews.length;
  const issues = truth.filter(
    (t) => t.status === "NOT_CONFIRMED" || t.status === "CONFLICT"
  ).length;
  const missingContext = userReviews.filter(
    (r) =>
      r.reason === "Missing context" ||
      r.reason === "Needs more context" ||
      r.reason === "Evidence is incomplete"
  ).length;
  const overconfident = truth.filter((t) => t.mismatch).length;
  const changed = truth.filter((t) => {
    const you = t.votes.find((v) => v.reviewerId === "you");
    if (!you) return false;
    // Your disagree/unclear on high-AI-confidence claims "changed" the record
    return (
      t.item.aiConfidence >= 80 &&
      (you.decision === "DISAGREE" || you.decision === "UNCLEAR") &&
      t.consensus < 75
    );
  }).length;

  return { reviewed, issues, missingContext, overconfident, changed };
}
