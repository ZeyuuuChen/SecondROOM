import type { ReviewItem } from "@/lib/types";

/** Review items for Product Launch — Germany (demo uses 6). */
export const REVIEW_ITEMS: Record<string, ReviewItem> = {
  "dec-september": {
    id: "dec-september",
    type: "DECISION",
    title: "Launch the product in Germany in September.",
    aiInterpretation: "The team agreed to target September for launch.",
    aiConfidence: 92,
    timestampStart: "01:24:32",
    timestampEnd: "01:26:14",
    speakers: ["Alexander", "Maria", "David"],
    transcript: [
      {
        speaker: "Alexander",
        text: "I think September could be our target.",
        highlight: true,
      },
      {
        speaker: "Maria",
        text: "I'm not sure we're ready — only if legal clears it.",
        highlight: true,
      },
      {
        speaker: "David",
        text: "Then it's not really a final decision yet.",
        highlight: true,
      },
      {
        speaker: "Alexander",
        text: "Okay. Let's make September the target, but we'll confirm after legal review.",
        highlight: true,
      },
    ],
    evidenceSays:
      "September is a tentative target, subject to legal review — not a confirmed decision.",
    warning: "AI MAY HAVE OVERSTATED CERTAINTY",
    risk: "high",
    isCenterpiece: true,
    presetVotes: [
      { reviewerId: "alex", decision: "AGREE" },
      { reviewerId: "maria", decision: "UNCLEAR" },
      { reviewerId: "david", decision: "DISAGREE", reason: "Discussion, not decision" },
      {
        reviewerId: "sophie",
        decision: "DISAGREE",
        reason: "Missing context",
      },
    ],
  },

  "dec-migration": {
    id: "dec-migration",
    type: "DECISION",
    title: "Engineering owns the EU data migration.",
    aiInterpretation: "Engineering agreed to own migration end-to-end.",
    aiConfidence: 89,
    timestampStart: "00:41:10",
    timestampEnd: "00:43:02",
    speakers: ["David", "Alexander", "Lisa"],
    transcript: [
      {
        speaker: "Alexander",
        text: "Who can own the EU migration workstream?",
      },
      {
        speaker: "David",
        text: "We can help, but we'd need infra capacity from Tom's team.",
        highlight: true,
      },
      {
        speaker: "Lisa",
        text: "Product still needs to define the cutover criteria.",
        highlight: true,
      },
      {
        speaker: "David",
        text: "So not a clean ownership handoff yet.",
        highlight: true,
      },
    ],
    evidenceSays:
      "Engineering offered support, not sole ownership. Cutover criteria still open.",
    warning: "AI / HUMAN MISMATCH LIKELY",
    risk: "high",
    presetVotes: [
      { reviewerId: "alex", decision: "UNCLEAR" },
      { reviewerId: "maria", decision: "DISAGREE", reason: "Incorrect attribution" },
      { reviewerId: "david", decision: "DISAGREE", reason: "Not what was decided" },
      { reviewerId: "sophie", decision: "UNCLEAR" },
    ],
  },

  "dec-budget": {
    id: "dec-budget",
    type: "DECISION",
    title: "Increase Germany go-to-market budget by €120k.",
    aiInterpretation: "Budget increase of €120k was approved in the room.",
    aiConfidence: 94,
    timestampStart: "00:18:44",
    timestampEnd: "00:20:11",
    speakers: ["Alexander", "Tom", "Sophie"],
    transcript: [
      {
        speaker: "Tom",
        text: "We need an extra €120k for localized campaigns.",
        highlight: true,
      },
      {
        speaker: "Alexander",
        text: "Approved — take it from the EU growth buffer.",
        highlight: true,
      },
      {
        speaker: "Tom",
        text: "Great. I'll update the forecast today.",
      },
    ],
    evidenceSays: "Clear verbal approval with source of funds named.",
    risk: "low",
    presetVotes: [
      { reviewerId: "alex", decision: "AGREE" },
      { reviewerId: "maria", decision: "AGREE" },
      { reviewerId: "david", decision: "AGREE" },
      { reviewerId: "sophie", decision: "AGREE" },
    ],
  },

  "dec-legal": {
    id: "dec-legal",
    type: "DECISION",
    title: "Legal approval is already secured for September launch.",
    aiInterpretation: "Legal clearance was treated as complete.",
    aiConfidence: 76,
    timestampStart: "01:25:40",
    timestampEnd: "01:26:50",
    speakers: ["Maria", "Alexander"],
    transcript: [
      {
        speaker: "Maria",
        text: "Legal hasn't signed off yet — Sophie isn't even here.",
        highlight: true,
      },
      {
        speaker: "Alexander",
        text: "Right, we still need that before we call it locked.",
        highlight: true,
      },
    ],
    evidenceSays: "Legal approval is explicitly still pending.",
    warning: "AI OVERSTATED A PENDING APPROVAL",
    risk: "high",
    isPostMeetingSignal: true,
    presetVotes: [
      { reviewerId: "alex", decision: "DISAGREE", reason: "Too confident" },
      { reviewerId: "maria", decision: "DISAGREE" },
      { reviewerId: "david", decision: "DISAGREE" },
      {
        reviewerId: "sophie",
        decision: "DISAGREE",
        reason: "Missing context",
      },
    ],
  },

  "fact-revenue": {
    id: "fact-revenue",
    type: "FACT",
    title: "Germany represents 18% of our European revenue.",
    aiInterpretation: "Germany share of EU revenue is 18%.",
    aiConfidence: 91,
    timestampStart: "00:08:12",
    timestampEnd: "00:09:01",
    speakers: ["Lisa", "Tom"],
    transcript: [
      {
        speaker: "Lisa",
        text: "Germany is about 18% of European revenue today.",
        highlight: true,
      },
      {
        speaker: "Tom",
        text: "Yes — trailing twelve months, same as the board pack.",
        highlight: true,
      },
    ],
    evidenceSays: "Statement matches what was said and cross-confirmed.",
    risk: "low",
    presetVotes: [
      { reviewerId: "alex", decision: "AGREE" },
      { reviewerId: "maria", decision: "AGREE" },
      { reviewerId: "david", decision: "AGREE" },
      { reviewerId: "sophie", decision: "AGREE" },
    ],
  },

  "fact-competitor": {
    id: "fact-competitor",
    type: "FACT",
    title: "Competitor X already launched in Germany last month.",
    aiInterpretation: "Competitor X launched in Germany in July 2026.",
    aiConfidence: 84,
    timestampStart: "00:11:20",
    timestampEnd: "00:12:05",
    speakers: ["Lisa", "Alexander"],
    transcript: [
      {
        speaker: "Lisa",
        text: "I heard Competitor X started a pilot in Berlin last month — not a full launch.",
        highlight: true,
      },
      {
        speaker: "Alexander",
        text: "Okay, so presence, not nationwide launch.",
        highlight: true,
      },
    ],
    evidenceSays: "It was a Berlin pilot, not a full Germany launch.",
    warning: "AI GENERALIZED A PILOT INTO A LAUNCH",
    risk: "medium",
    presetVotes: [
      { reviewerId: "alex", decision: "UNCLEAR" },
      { reviewerId: "maria", decision: "DISAGREE", reason: "Too confident" },
      { reviewerId: "david", decision: "UNCLEAR" },
      { reviewerId: "sophie", decision: "UNCLEAR" },
    ],
  },

  "fact-capacity": {
    id: "fact-capacity",
    type: "FACT",
    title: "Support can handle 2× German ticket volume with current headcount.",
    aiInterpretation: "Support capacity is sufficient for launch load.",
    aiConfidence: 80,
    timestampStart: "00:33:18",
    timestampEnd: "00:34:40",
    speakers: ["Maria", "David"],
    transcript: [
      {
        speaker: "Maria",
        text: "With current headcount we'd be fine for a soft launch — not 2× overnight.",
        highlight: true,
      },
      {
        speaker: "David",
        text: "If marketing spikes volume, we'd need temps.",
        highlight: true,
      },
    ],
    evidenceSays: "Capacity claim is conditional and weaker than AI stated.",
    risk: "medium",
    presetVotes: [
      { reviewerId: "alex", decision: "UNCLEAR" },
      { reviewerId: "maria", decision: "DISAGREE" },
      { reviewerId: "david", decision: "DISAGREE" },
      { reviewerId: "sophie", decision: "UNCLEAR" },
    ],
  },

  "act-checklist": {
    id: "act-checklist",
    type: "ACTION",
    title: "Maria will own the compliance checklist.",
    aiInterpretation: "Maria accepted ownership of the compliance checklist.",
    aiConfidence: 94,
    timestampStart: "00:52:08",
    timestampEnd: "00:53:01",
    speakers: ["Alexander", "Maria"],
    transcript: [
      { speaker: "Maria", text: "I can help with the checklist.", highlight: true },
      {
        speaker: "Alexander",
        text: "Great — can you own it?",
        highlight: true,
      },
      { speaker: "Maria", text: "Yes.", highlight: true },
    ],
    evidenceSays: "Clear ask and clear acceptance. Ownership is confirmed.",
    risk: "low",
    presetVotes: [
      { reviewerId: "alex", decision: "AGREE" },
      { reviewerId: "maria", decision: "AGREE" },
      { reviewerId: "david", decision: "AGREE" },
      { reviewerId: "sophie", decision: "AGREE" },
    ],
  },

  "act-forecast": {
    id: "act-forecast",
    type: "ACTION",
    title: "Tom will update the Germany revenue forecast today.",
    aiInterpretation: "Tom committed to update the forecast the same day.",
    aiConfidence: 88,
    timestampStart: "00:20:05",
    timestampEnd: "00:20:40",
    speakers: ["Tom", "Alexander"],
    transcript: [
      {
        speaker: "Tom",
        text: "I'll update the forecast today after this call.",
        highlight: true,
      },
      { speaker: "Alexander", text: "Perfect — send it to finance." },
    ],
    evidenceSays: "Explicit same-day commitment from Tom.",
    risk: "low",
    presetVotes: [
      { reviewerId: "alex", decision: "AGREE" },
      { reviewerId: "maria", decision: "AGREE" },
      { reviewerId: "david", decision: "AGREE" },
      { reviewerId: "sophie", decision: "AGREE" },
    ],
  },

  "act-cutover": {
    id: "act-cutover",
    type: "ACTION",
    title: "Lisa will publish cutover criteria by Friday.",
    aiInterpretation: "Lisa committed to publish cutover criteria this week.",
    aiConfidence: 77,
    timestampStart: "00:42:30",
    timestampEnd: "00:43:20",
    speakers: ["Lisa", "David"],
    transcript: [
      {
        speaker: "David",
        text: "Can we get cutover criteria this week?",
      },
      {
        speaker: "Lisa",
        text: "I'll try for Friday — depends on security review timing.",
        highlight: true,
      },
    ],
    evidenceSays: "Soft commitment, contingent on security — not a hard deadline.",
    warning: "AI HARDENED A SOFT COMMITMENT",
    risk: "medium",
    presetVotes: [
      { reviewerId: "alex", decision: "UNCLEAR" },
      { reviewerId: "maria", decision: "UNCLEAR" },
      { reviewerId: "david", decision: "UNCLEAR" },
      { reviewerId: "sophie", decision: "AGREE" },
    ],
  },

  "dis-eng-oppose": {
    id: "dis-eng-oppose",
    type: "DISAGREEMENT",
    title: "Engineering opposed the September launch.",
    aiInterpretation: "Engineering formally opposed launching in September.",
    aiConfidence: 81,
    timestampStart: "01:24:50",
    timestampEnd: "01:25:55",
    speakers: ["David", "Alexander"],
    transcript: [
      {
        speaker: "David",
        text: "I'm not opposing September — I'm saying it can't be final until legal clears.",
        highlight: true,
      },
      {
        speaker: "Alexander",
        text: "Got it — caution, not a veto.",
        highlight: true,
      },
    ],
    evidenceSays: "Engineering raised a condition, not opposition.",
    warning: "AI MISLABELED CAUTION AS OPPOSITION",
    risk: "medium",
    presetVotes: [
      { reviewerId: "alex", decision: "DISAGREE", reason: "Incorrect attribution" },
      { reviewerId: "maria", decision: "DISAGREE" },
      { reviewerId: "david", decision: "DISAGREE" },
      { reviewerId: "sophie", decision: "UNCLEAR" },
    ],
  },

  "dis-sales-push": {
    id: "dis-sales-push",
    type: "DISAGREEMENT",
    title: "Sales wanted to delay the Germany launch to Q4.",
    aiInterpretation: "Sales argued for delaying launch into Q4.",
    aiConfidence: 72,
    timestampStart: "00:27:10",
    timestampEnd: "00:28:00",
    speakers: ["Tom", "Alexander"],
    transcript: [
      {
        speaker: "Tom",
        text: "If legal slips, Q4 is a fallback — I'm not asking to delay today.",
        highlight: true,
      },
      {
        speaker: "Alexander",
        text: "Agreed — fallback plan only.",
        highlight: true,
      },
    ],
    evidenceSays: "Q4 was a contingency, not a preferred delay.",
    risk: "medium",
    presetVotes: [
      { reviewerId: "alex", decision: "DISAGREE" },
      { reviewerId: "maria", decision: "UNCLEAR" },
      { reviewerId: "david", decision: "DISAGREE" },
      { reviewerId: "sophie", decision: "DISAGREE" },
    ],
  },
};

/** Short demo path: 6 claims, keeps the key pitch moments. */
export const DEMO_ITEM_ORDER = [
  "dec-september", // AI 92% overstated decision — open evidence
  "act-checklist", // AI correct, human confirms
  "dec-migration", // AI / human mismatch
  "fact-revenue", // clear fact
  "dec-budget", // confirmed decision
  "dec-legal", // challenged + post-meeting legal signal
] as const;

export function getReviewItems(ids: string[]): ReviewItem[] {
  return ids.map((id) => {
    const item = REVIEW_ITEMS[id];
    if (!item) throw new Error(`Missing review item: ${id}`);
    return item;
  });
}
