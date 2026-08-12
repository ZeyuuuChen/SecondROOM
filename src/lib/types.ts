export type ClaimType = "DECISION" | "FACT" | "ACTION" | "DISAGREEMENT";

export type ReviewDecision = "AGREE" | "UNCLEAR" | "DISAGREE";

export type ClaimStatus = "CONFIRMED" | "NEEDS_REVIEW" | "NOT_CONFIRMED" | "CONFLICT";

export type DisagreeReason =
  | "Not what was decided"
  | "Missing context"
  | "Incorrect attribution"
  | "Too confident"
  | "Other";

export type UnclearReason =
  | "Needs more context"
  | "Ambiguous wording"
  | "Discussion, not decision"
  | "Evidence is incomplete";

export interface TranscriptLine {
  speaker: string;
  text: string;
  highlight?: boolean;
}

export interface ReviewerVote {
  reviewerId: string;
  decision: ReviewDecision;
  reason?: string;
}

export interface ReviewItem {
  id: string;
  type: ClaimType;
  title: string;
  aiInterpretation: string;
  aiConfidence: number;
  timestampStart: string;
  timestampEnd: string;
  speakers: string[];
  transcript: TranscriptLine[];
  evidenceSays: string;
  warning?: string;
  risk: "low" | "medium" | "high";
  presetVotes: ReviewerVote[];
  isCenterpiece?: boolean;
  isPostMeetingSignal?: boolean;
}

export interface Reviewer {
  id: string;
  name: string;
  role: string;
  attended: boolean;
  completion: number;
}

export interface MeetingSummary {
  id: string;
  title: string;
  date: string;
  durationMin: number;
  participants: string[];
  participantCount: number;
  status: string;
  decisionsCount: number;
  factsCount: number;
  actionsCount: number;
  openQuestionsCount: number;
  claimsCount: number;
  blurb: string;
  humanReviewed: string;
  consensusPct: number;
}

export interface Meeting extends MeetingSummary {
  reviewItemIds: string[];
  postMeetingNote?: {
    reviewerId: string;
    concern: string;
    impact: "LOW" | "MEDIUM" | "HIGH";
    relatedItemId: string;
  };
}

export interface UserReview {
  itemId: string;
  decision: ReviewDecision;
  reason?: string;
}

export type AppPhase =
  | "landing"
  | "select"
  | "overview"
  | "threshold"
  | "secondRoom"
  | "review"
  | "itemResult"
  | "truth"
  | "final";

export interface AppState {
  phase: AppPhase;
  meetingId: string | null;
  currentIndex: number;
  userReviews: UserReview[];
  evidenceOpen: boolean;
  lastDecision: ReviewDecision | null;
  streak: number;
  reasonPrompt: ReviewDecision | null;
}
