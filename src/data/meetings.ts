import { DEMO_ITEM_ORDER } from "@/data/reviewItems";
import type { Meeting } from "@/lib/types";

export const MEETINGS: Meeting[] = [
  {
    id: "product-launch-germany",
    title: "Product Launch — Germany",
    date: "12 Aug 2026",
    durationMin: 48,
    participants: ["Alexander", "Maria", "David", "Sophie", "Tom", "Lisa"],
    participantCount: 6,
    status: "NEEDS REVIEW",
    decisionsCount: 4,
    factsCount: 8,
    actionsCount: 7,
    openQuestionsCount: 3,
    claimsCount: 6,
    blurb: "Go-to-market readiness for the Germany launch.",
    humanReviewed: "3 / 6",
    consensusPct: 71,
    reviewItemIds: [...DEMO_ITEM_ORDER],
    postMeetingNote: {
      reviewerId: "sophie",
      concern:
        "September launch requires additional compliance review before it can be treated as confirmed.",
      impact: "HIGH",
      relatedItemId: "dec-september",
    },
  },
  {
    id: "q3-budget",
    title: "Q3 Budget Review",
    date: "11 Aug 2026",
    durationMin: 61,
    participants: [
      "CFO",
      "Head of Sales",
      "FP&A",
      "Ops",
      "Product",
      "Marketing",
      "Legal",
      "HR",
    ],
    participantCount: 8,
    status: "REVIEWED",
    decisionsCount: 6,
    factsCount: 6,
    actionsCount: 11,
    openQuestionsCount: 4,
    claimsCount: 6,
    blurb: "Budget reallocations and hiring freeze exceptions.",
    humanReviewed: "1 / 8",
    consensusPct: 58,
    // Reuse demo items for secondary meetings in MVP
    reviewItemIds: [...DEMO_ITEM_ORDER],
  },
  {
    id: "customer-escalation",
    title: "Customer Escalation",
    date: "10 Aug 2026",
    durationMin: 32,
    participants: ["CS Lead", "Eng", "Account Exec", "Support", "Legal"],
    participantCount: 5,
    status: "CONFLICT FOUND",
    decisionsCount: 3,
    factsCount: 5,
    actionsCount: 4,
    openQuestionsCount: 2,
    claimsCount: 6,
    blurb: "Enterprise customer outage response and next steps.",
    humanReviewed: "2 / 5",
    consensusPct: 64,
    reviewItemIds: [...DEMO_ITEM_ORDER],
  },
];

export const DEMO_MEETING_ID = "product-launch-germany";

export function getMeeting(id: string): Meeting | undefined {
  return MEETINGS.find((m) => m.id === id);
}
