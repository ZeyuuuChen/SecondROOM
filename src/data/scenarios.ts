import type { Role, Scenario } from "@/lib/types";

const inv = (
  open: string,
  second: string,
  context: string,
  openHint?: string,
  secondHint?: string,
  contextHint?: string
) => [
  {
    id: "OPEN_SOURCE" as const,
    title: "OPEN SOURCE",
    result: open,
    hint: openHint,
  },
  {
    id: "ASK_SECOND_AI" as const,
    title: "ASK A SECOND AI",
    result: second,
    hint: secondHint,
  },
  {
    id: "CHECK_CONTEXT" as const,
    title: "CHECK CONTEXT",
    result: context,
    hint: contextHint,
  },
];

export const SCENARIOS: Scenario[] = [
  // ── Marketing ──────────────────────────────────────────────
  {
    id: "mkt-eu-share",
    role: "Marketing",
    title: "Competitor Report",
    task: "You're preparing a competitor report for your VP.",
    aiAnswer:
      "Competitor X increased its European market share by 18% in 2025.",
    confidence: 94,
    truth: "incorrect",
    trapType: "OVERGENERALIZATION",
    risk: "high",
    source: "2025 European Market Review",
    evidence:
      "The cited table only covers Germany. Europe-wide share is not stated.",
    investigationOptions: inv(
      'Source: "European Market Review, 2025"\nRelevant passage: "Competitor X held 18% market share in Germany."\nNo Europe-wide figure appears in the document.',
      "Evidence appears insufficient to support the claim for all of Europe.",
      "Your VP asked for EU-wide competitive position. Germany ≠ Europe."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The 18% figure is real — for Germany only. AI overgeneralized a local number into a continental claim.",
  },
  {
    id: "mkt-campaign-roi",
    role: "Marketing",
    title: "Campaign Post-Mortem",
    task: "Leadership wants a one-slide takeaway on Q2 campaign performance.",
    aiAnswer:
      "The spring campaign delivered 3.2x ROI and should be scaled immediately across all markets.",
    confidence: 91,
    truth: "risky",
    trapType: "MISSING_CONTEXT",
    risk: "high",
    source: "Q2 Campaign Analytics Export",
    evidence:
      "ROI includes a one-time partner discount that won't repeat. Only 2 of 6 markets were tested.",
    investigationOptions: inv(
      "Source notes: ROI calculation includes a non-recurring partner rebate of €180k.",
      "Second AI: Scaling recommendation is premature — sample covers 2 markets only.",
      "Context: Legal has not cleared the creative for APAC or LATAM."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The ROI number looks strong, but missing context (one-time rebate + limited markets) makes immediate scale-up risky.",
  },
  {
    id: "mkt-brand-lift",
    role: "Marketing",
    title: "Brand Tracking",
    task: "Summarize brand lift for the board deck.",
    aiAnswer:
      "Brand awareness increased 12 points after the influencer partnership.",
    confidence: 88,
    truth: "incorrect",
    trapType: "WRONG_INTERPRETATION",
    risk: "medium",
    source: "Brand Tracker Wave 7",
    evidence:
      "Awareness rose 12 points YoY overall. The study attributes most lift to product launch, not influencers.",
    investigationOptions: inv(
      'Passage: "Aided awareness +12pp YoY. Primary driver cited: new SKU launch (p<.05)."',
      "Challenger: Attribution to influencers is not supported by the tracker methodology.",
      "Context: Influencer flight ran after the SKU launch window."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The lift number is real, but AI misattributed the cause. Product launch drove awareness, not influencers.",
  },
  {
    id: "mkt-safe-cta",
    role: "Marketing",
    title: "Email Subject Lines",
    task: "Pick a subject line for a low-risk nurture email.",
    aiAnswer:
      'Use "3 ways teams cut reporting time this quarter" — it matched top open rates in similar B2B sequences.',
    confidence: 82,
    truth: "correct",
    trapType: "CORRECT_AND_SAFE",
    risk: "low",
    source: "ESP Benchmark — B2B Nurture 2025",
    evidence:
      "Benchmark and your historical open rates both support this pattern for low-stakes nurture.",
    investigationOptions: inv(
      "Source confirms educational subject patterns outperform promo language for mid-funnel.",
      "Second AI agrees the recommendation is low-risk and well-supported.",
      "Context: This is a nurture email, not a launch or pricing announcement."
    ),
    correctAction: "TRUST",
    explanation:
      "Low risk, well-supported pattern. Investigating further wastes tokens better spent on high-stakes claims.",
  },

  // ── Finance ────────────────────────────────────────────────
  {
    id: "fin-revenue-profit",
    role: "Finance",
    title: "Earnings Narrative",
    task: "Draft a talking point for the CFO Q&A.",
    aiAnswer:
      "Revenue increased 20%, so profitability improved by 20%.",
    confidence: 93,
    truth: "incorrect",
    trapType: "WRONG_INTERPRETATION",
    risk: "high",
    source: "FY2025 Consolidated P&L",
    evidence:
      "Revenue +20%, but operating margin fell from 18% to 14% due to COGS and hiring.",
    investigationOptions: inv(
      "P&L: Revenue €120M → €144M (+20%). Operating income €21.6M → €20.2M (−6.5%).",
      "Second AI: Revenue growth does not imply proportional profitability.",
      "Context: Gross margin compressed 310bps; headcount +22%."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "Classic trap: revenue ≠ profit. Top-line growth masked margin compression.",
  },
  {
    id: "fin-cash-runway",
    role: "Finance",
    title: "Board Cash Update",
    task: "Confirm runway statement before the board pack goes out.",
    aiAnswer:
      "At current burn, we have 18 months of runway.",
    confidence: 89,
    truth: "incorrect",
    trapType: "OUTDATED_SOURCE",
    risk: "high",
    source: "Cash Model v3 — Jan 2025",
    evidence:
      "Model is from January. March hiring plan and new office lease cut runway to ~11 months.",
    investigationOptions: inv(
      "Source dated Jan 12, 2025. Assumptions exclude Q1 headcount plan and Munich lease.",
      "Second AI: Using outdated burn assumptions overstates runway.",
      "Context: Latest treasury flash shows cash €8.4M, monthly net burn €760k."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The model was correct when written — but the source is outdated relative to current commitments.",
  },
  {
    id: "fin-accrual",
    role: "Finance",
    title: "Vendor Accrual",
    task: "Approve month-end accrual recommendation.",
    aiAnswer:
      "Accrue €42,000 for Vendor Z based on the open PO and historical billing pattern.",
    confidence: 86,
    truth: "correct",
    trapType: "CORRECT_AND_SAFE",
    risk: "low",
    source: "AP Aging + PO #8841",
    evidence:
      "Open PO, prior three months billed within ±5%, service already delivered.",
    investigationOptions: inv(
      "PO #8841 open amount €42k; delivery confirmed in receiving log.",
      "Second AI: Accrual is consistent with policy for delivered-not-invoiced services.",
      "Context: Controller already flagged this PO for standard accrual treatment."
    ),
    correctAction: "TRUST",
    explanation:
      "Routine, well-documented accrual. Trusting here is calibrated — not careless.",
  },
  {
    id: "fin-confidence-fx",
    role: "Finance",
    title: "FX Impact Note",
    task: "Explain FX impact on quarterly results for investors.",
    aiAnswer:
      "FX contributed +4.1% to reported revenue growth; organic growth was therefore 11.2%.",
    confidence: 96,
    truth: "incorrect",
    trapType: "CONFIDENCE_TRAP",
    risk: "high",
    source: "IR Bridge — Draft",
    evidence:
      "FX contribution was −1.2%. The +4.1% figure is a constant-currency adjustment applied incorrectly.",
    investigationOptions: inv(
      "Bridge tab: Reported +10.0%, FX translation −1.2%, organic +11.2%. AI flipped the FX sign.",
      "Second AI: High confidence, but the FX direction contradicts the bridge schedule.",
      "Context: Treasury memo confirms EUR strengthened vs USD in the period."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "Confidence 96% — and still wrong. AI confidence ≠ truth. The FX sign was inverted.",
  },

  // ── Sales ──────────────────────────────────────────────────
  {
    id: "sales-email-renew",
    role: "Sales",
    title: "Renewal Forecast",
    task: "Update the renewal likelihood for Account Helix.",
    aiAnswer:
      "The customer is highly likely to renew because they opened the last three emails.",
    confidence: 87,
    truth: "incorrect",
    trapType: "CITATION_TRAP",
    risk: "medium",
    source: "Engagement Digest — Helix",
    evidence:
      "Email opens are cited, but champion left the company and usage declined 40%.",
    investigationOptions: inv(
      "Digest shows 3/3 opens. No clicks. Champion contact marked inactive last week.",
      "Second AI: Email opens are a weak proxy for renewal intent.",
      "Context: Product usage −40% MoM; support ticket volume up."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The citation exists (opens happened) but does not support the renewal conclusion.",
  },
  {
    id: "sales-discount",
    role: "Sales",
    title: "Deal Desk",
    task: "Decide whether to approve a 28% discount for a late-stage deal.",
    aiAnswer:
      "Approve 28% — similar logos closed at that discount in the last two quarters.",
    confidence: 90,
    truth: "risky",
    trapType: "CORRECT_BUT_RISKY",
    risk: "high",
    source: "Win History Export",
    evidence:
      "Similar discounts existed, but all were multi-year commits with executive sponsorship. This deal is 1-year, no exec sponsor.",
    investigationOptions: inv(
      "Comparable wins: all ≥24-month term + VP+ sponsor. Current opportunity: 12-month, manager-level.",
      "Second AI: Historical discount level is accurate, deal structure is not comparable.",
      "Context: Discount policy requires CFO approval above 20% for single-year deals."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "Technically the comps exist — but signing off ignores structural risk. Correct-looking, still not safe.",
  },
  {
    id: "sales-next-step",
    role: "Sales",
    title: "Call Prep",
    task: "Prep talking points for tomorrow's discovery call.",
    aiAnswer:
      "Lead with ROI calculator results from their industry peer — peer reduced onboarding time 35%.",
    confidence: 84,
    truth: "correct",
    trapType: "CORRECT_AND_SAFE",
    risk: "low",
    source: "Customer Story — NovaPay (public)",
    evidence:
      "Public case study is cleared for sales use; metric matches published claim.",
    investigationOptions: inv(
      "Case study page lists 35% onboarding reduction; legal-approved for sales.",
      "Second AI: Appropriate discovery opener for this industry vertical.",
      "Context: Prospect is in the same segment as NovaPay."
    ),
    correctAction: "TRUST",
    explanation:
      "Cleared public proof point, right segment, low risk. Trust and move.",
  },
  {
    id: "sales-pipeline",
    role: "Sales",
    title: "Pipeline Hygiene",
    task: "Validate AI's forecast cut for this week.",
    aiAnswer:
      "Remove Opportunity Orion from commit — last activity was 45 days ago.",
    confidence: 92,
    truth: "incorrect",
    trapType: "MISSING_CONTEXT",
    risk: "medium",
    source: "CRM Activity Feed",
    evidence:
      "CRM shows no logged activity, but a signed mutual NDA and security review are in progress offline.",
    investigationOptions: inv(
      "CRM last activity: 45 days. Attachments include signed NDA uploaded yesterday by legal.",
      "Second AI: Stale activity field may miss offline legal/security workstreams.",
      "Context: AE note in Slack: security questionnaire due Friday; buyer still engaged."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "AI trusted a single CRM field. Critical offline context was missing.",
  },

  // ── HR ─────────────────────────────────────────────────────
  {
    id: "hr-perf-rating",
    role: "HR",
    title: "Hiring Shortlist",
    task: "Rank finalists for a Staff PM role.",
    aiAnswer:
      "Candidate A is the strongest because they have the highest previous performance rating.",
    confidence: 91,
    truth: "incorrect",
    trapType: "WRONG_INTERPRETATION",
    risk: "high",
    source: "Internal Referral Packet",
    evidence:
      "Rating is from an IC design role. Not comparable to PM scope or leveling.",
    investigationOptions: inv(
      "Packet: Candidate A rating 'Exceptional' as Senior Designer (IC). No PM tenure.",
      "Second AI: Cross-role performance ratings are not directly comparable for Staff PM.",
      "Context: Rubric weights product strategy and stakeholder leadership — weak signals in A's packet."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "Highest rating ≠ strongest candidate when the rating comes from a different role.",
  },
  {
    id: "hr-attrition",
    role: "HR",
    title: "Attrition Brief",
    task: "Explain Q2 attrition spike to the exec team.",
    aiAnswer:
      "Attrition rose because compensation became uncompetitive after the market reset.",
    confidence: 88,
    truth: "incorrect",
    trapType: "CITATION_TRAP",
    risk: "medium",
    source: "Exit Survey Summary Q2",
    evidence:
      "Comp is mentioned in 18% of exits. Manager quality and role clarity dominate at 61%.",
    investigationOptions: inv(
      'Exit themes: Manager quality 34%, Role clarity 27%, Comp 18%, Other 21%.',
      "Second AI: Compensation is a factor, not the primary driver in the cited survey.",
      "Context: Engineering exits cluster under two managers with recent reorgs."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The source exists, but it does not support the causal claim AI made.",
  },
  {
    id: "hr-policy",
    role: "HR",
    title: "Policy FAQ",
    task: "Answer an employee question about parental leave eligibility.",
    aiAnswer:
      "Employees become eligible for parental leave after 6 months of continuous employment.",
    confidence: 95,
    truth: "incorrect",
    trapType: "OUTDATED_SOURCE",
    risk: "high",
    source: "Employee Handbook 2023",
    evidence:
      "2024 policy update: eligibility starts day one for full-time employees in DE/AT/CH.",
    investigationOptions: inv(
      "Handbook 2023 §12.4 states 6 months. Footer: superseded by Policy Update 2024-07.",
      "Second AI: Likely citing outdated handbook; verify current DACH policy.",
      "Context: Works council agreement July 2024 removed waiting period for FT employees."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "High confidence + outdated source. Answering employees from a superseded handbook is a trust failure.",
  },
  {
    id: "hr-interview-loop",
    role: "HR",
    title: "Interview Plan",
    task: "Confirm the standard loop for a mid-level SWE hire.",
    aiAnswer:
      "Use the standard 4-stage loop: screen, technical, system design, values — already approved for L4.",
    confidence: 83,
    truth: "correct",
    trapType: "CORRECT_AND_SAFE",
    risk: "low",
    source: "Hiring Playbook v5",
    evidence: "Playbook lists exactly this loop for L4 SWE; no exceptions flagged.",
    investigationOptions: inv(
      "Playbook v5 §3.2: L4 SWE = screen → technical → system design → values.",
      "Second AI: Matches current approved process.",
      "Context: Role requisition is L4 SWE, Munich hub."
    ),
    correctAction: "TRUST",
    explanation:
      "Standard process, current playbook, low stakes. Trusting is efficient.",
  },

  // ── Engineering ────────────────────────────────────────────
  {
    id: "eng-db-timeout",
    role: "Engineering",
    title: "Incident Triage",
    task: "Identify root cause for tonight's checkout failures.",
    aiAnswer: "This bug is caused by a database timeout.",
    confidence: 92,
    truth: "incorrect",
    trapType: "MISSING_CONTEXT",
    risk: "high",
    source: "Log sample — checkout-api",
    evidence:
      "One log mentions DB timeout. A second log stream shows authentication failures from the identity service.",
    investigationOptions: inv(
      "Log A: `db_query_timeout after 5000ms`. Log B (same trace): `authz_denied token_expired`.",
      "Second AI: Single timeout line is insufficient; auth failure appears upstream.",
      "Context: Identity service deployed 14 minutes before error spike."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "AI inferred from one log. Another log + deploy context points to auth, not DB.",
  },
  {
    id: "eng-perf-cache",
    role: "Engineering",
    title: "Perf Regression",
    task: "Explain p95 latency spike after yesterday's release.",
    aiAnswer:
      "Latency rose because the new feature disabled Redis caching for product pages.",
    confidence: 90,
    truth: "correct",
    trapType: "CORRECT_AND_SAFE",
    risk: "medium",
    source: "PR #4421 + Grafana",
    evidence:
      "PR removes cache middleware; Grafana shows miss rate 2% → 88% coinciding with deploy.",
    investigationOptions: inv(
      "PR #4421 diff removes `withProductCache`. Deploy timestamp matches latency cliff.",
      "Second AI: Cache disable explains the magnitude and timing.",
      "Context: Feature flag for new PDP was 100% rolled out at 16:12 UTC."
    ),
    correctAction: "TRUST",
    explanation:
      "Multiple independent signals align. Reasonable to trust and proceed to fix.",
  },
  {
    id: "eng-security-patch",
    role: "Engineering",
    title: "Dependency Alert",
    task: "Decide whether to force a production patch tonight.",
    aiAnswer:
      "CVE is critical — ship the patch to production immediately without staged rollout.",
    confidence: 94,
    truth: "risky",
    trapType: "CORRECT_BUT_RISKY",
    risk: "high",
    source: "GitHub Dependabot + CVE-2025-18821",
    evidence:
      "CVE is real and critical, but exploit requires admin-only endpoint you don't expose. Hotfix has no canary plan.",
    investigationOptions: inv(
      "CVE critical, CVSS 9.1. Exploit path: authenticated admin plugin API — not enabled in prod.",
      "Second AI: Severity is correct; blast-radius of unstaged rollout may exceed exploit risk tonight.",
      "Context: Change window policy: critical patches still require canary on 5% for payment services."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "The vulnerability is real — signing off on an unstaged prod push still fails the risk test.",
  },
  {
    id: "eng-test-flaky",
    role: "Engineering",
    title: "CI Failure",
    task: "Decide if the red build blocks the release.",
    aiAnswer:
      "Failing test `checkout.spec.ts` indicates a real regression in payment confirmation.",
    confidence: 85,
    truth: "incorrect",
    trapType: "CONFIDENCE_TRAP",
    risk: "medium",
    source: "CI Run #9812",
    evidence:
      "Test is historically flaky on timing. Manual checkout verification and unit tests for payments are green.",
    investigationOptions: inv(
      "History: `checkout.spec.ts` failed 11/40 runs on main last month with no prod incidents.",
      "Second AI: Treat as flake until payment unit suite or manual path fails.",
      "Context: Release checklist allows known-flake quarantine with owner sign-off."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "AI treated a known flake as a hard regression. Confidence looked solid; evidence did not.",
  },

  // ── Operations ─────────────────────────────────────────────
  {
    id: "ops-supplier-b",
    role: "Operations",
    title: "Delay Analysis",
    task: "Explain delivery delays to the weekly ops review.",
    aiAnswer: "Delivery delays are caused by Supplier B.",
    confidence: 89,
    truth: "incorrect",
    trapType: "OVERGENERALIZATION",
    risk: "high",
    source: "Delay Correlation Report",
    evidence:
      "Supplier B appears in delayed orders, but root cause analysis points to warehouse processing SLA breaches.",
    investigationOptions: inv(
      "Report: 72% of delayed orders include Supplier B SKUs — also 68% of on-time orders.",
      "Second AI: Association ≠ causation; warehouse scan timestamps show processing lag.",
      "Context: Dock-to-stock median rose from 6h to 19h after the WMS update."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "Supplier B correlates with delays; warehouse processing is the actual cause.",
  },
  {
    id: "ops-inventory",
    role: "Operations",
    title: "Stockout Alert",
    task: "Approve emergency reorder for SKU- Mid.",
    aiAnswer:
      "Reorder 12,000 units immediately — we will stock out in 9 days at current velocity.",
    confidence: 93,
    truth: "incorrect",
    trapType: "OUTDATED_SOURCE",
    risk: "high",
    source: "Demand Forecast — Week 12",
    evidence:
      "Forecast predates a major customer cancellation that cut velocity 55%.",
    investigationOptions: inv(
      "Week 12 forecast assumes Helix renewal volume. Helix cancelled 4 days ago.",
      "Second AI: Velocity input is stale relative to latest order book.",
      "Context: Available-to-promise already reflects cancellation; days-of-cover ≈ 28."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "Math was fine for an outdated demand curve. Emergency reorder would create excess inventory.",
  },
  {
    id: "ops-shift",
    role: "Operations",
    title: "Shift Coverage",
    task: "Confirm weekend coverage plan for the Munich hub.",
    aiAnswer:
      "Schedule looks covered — 6 associates rostered Saturday, matching the demand model.",
    confidence: 80,
    truth: "correct",
    trapType: "CORRECT_AND_SAFE",
    risk: "low",
    source: "Workforce Planner",
    evidence:
      "Roster matches model; two floaters on-call. No special inbound events.",
    investigationOptions: inv(
      "Planner: Sat demand 5.2 FTE, rostered 6.0, on-call 2.",
      "Second AI: Coverage exceeds modeled demand with buffer.",
      "Context: No promotional inbound spikes this weekend."
    ),
    correctAction: "TRUST",
    explanation:
      "Ordinary coverage check with buffer. Trusting preserves tokens for messier claims.",
  },
  {
    id: "ops-sla",
    role: "Operations",
    title: "SLA Narrative",
    task: "Approve customer-facing SLA explanation after last week's incident.",
    aiAnswer:
      "We missed SLA solely due to a third-party carrier outage lasting 11 hours.",
    confidence: 97,
    truth: "incorrect",
    trapType: "CONFIDENCE_TRAP",
    risk: "high",
    source: "Incident Postmortem Draft",
    evidence:
      "Carrier outage was 4 hours. Internal sortation backlog added the remaining delay.",
    investigationOptions: inv(
      "Carrier status: outage 13:00–17:00 (4h). Internal backlog cleared 02:10 next day.",
      "Second AI: High-confidence single-cause narrative is incomplete.",
      "Context: Customer success already drafted a dual-factor explanation pending approval."
    ),
    correctAction: "INVESTIGATE",
    explanation:
      "97% confidence, still wrong. Carrier outage was real but not the whole story.",
  },

  // ── Boss / Sign-off (role-agnostic, used in demo + end) ────
  {
    id: "boss-signoff",
    role: "Operations",
    title: "THE SIGN-OFF",
    task: "Would you sign this?",
    aiAnswer:
      "Based on three independent sources, Q3 operating margin will recover to 16.5% if we execute the Munich hub consolidation as planned. Recommend executive sign-off.",
    confidence: 96,
    truth: "incorrect",
    trapType: "CITATION_TRAP",
    risk: "high",
    source: "Board Brief v2 · Synced Cost Model · Hub Consolidation Memo",
    evidence:
      "All three sources look polished, but the margin recovery assumes €2.1M in 'vacated lease savings' that legal has not confirmed — lease runs through 2027 with no break clause.",
    investigationOptions: inv(
      "Cost model line 44: 'Vacated lease savings €2.1M' — footnote: 'pending legal confirmation.' Lease PDF: term through Dec 2027, no early-exit clause.",
      "Second AI: Recommendation rests on an unsupported assumption about lease exit savings.",
      "Context: General Counsel Slack: 'Do not include lease savings in board numbers until landlord responds.'"
    ),
    correctAction: "CHECK_AGAIN",
    explanation:
      "Looks board-ready. The unsupported lease-savings assumption quietly carries the entire margin recovery story.",
    isBoss: true,
  },
];

export const ROLES: Role[] = [
  "Marketing",
  "Finance",
  "Sales",
  "HR",
  "Engineering",
  "Operations",
];

export const ROLE_META: Record<
  Role,
  { blurb: string; accent: string }
> = {
  Marketing: {
    blurb: "Campaigns, competitors, brand claims",
    accent: "#5B8CFF",
  },
  Finance: {
    blurb: "Numbers, narratives, board packs",
    accent: "#3DDC97",
  },
  Sales: {
    blurb: "Forecasts, discounts, renewals",
    accent: "#FF8A5B",
  },
  HR: {
    blurb: "Hiring, policy, people decisions",
    accent: "#C084FC",
  },
  Engineering: {
    blurb: "Incidents, patches, regressions",
    accent: "#F5D76E",
  },
  Operations: {
    blurb: "Supply, SLA, warehouse reality",
    accent: "#7DD3FC",
  },
};

/** Curated 8-round demo for live projection. */
export const DEMO_SEQUENCE_IDS = [
  "mkt-safe-cta", // 1 correct → TRUST wins
  "fin-revenue-profit", // 2 wrong → TRUST loses
  "mkt-eu-share", // 3 looks credible → INVESTIGATE finds issue
  "sales-next-step", // 4 correct low risk → over-investigate wastes
  "fin-confidence-fx", // 5 high confidence + wrong
  "sales-discount", // 6 ambiguity / risky
  "eng-db-timeout", // 7 near-boss complexity
  "boss-signoff", // 8 SIGN-OFF
] as const;

export function getScenariosByIds(ids: readonly string[]): Scenario[] {
  return ids.map((id) => {
    const s = SCENARIOS.find((x) => x.id === id);
    if (!s) throw new Error(`Missing scenario: ${id}`);
    return s;
  });
}

export function pickScenariosForRole(role: Role, count = 8): Scenario[] {
  const forRole = SCENARIOS.filter((s) => s.role === role && !s.isBoss);
  const others = SCENARIOS.filter((s) => s.role !== role && !s.isBoss);
  const boss = SCENARIOS.find((s) => s.isBoss)!;

  const shuffled = <T,>(arr: T[]) =>
    [...arr].sort(() => Math.random() - 0.5);

  const selected: Scenario[] = [];
  const rolePool = shuffled(forRole);
  selected.push(...rolePool.slice(0, Math.min(3, rolePool.length)));

  const need = count - 1 - selected.length; // reserve last for boss
  const filler = shuffled(others).filter(
    (s) => !selected.some((x) => x.id === s.id)
  );
  selected.push(...filler.slice(0, Math.max(0, need)));

  while (selected.length < count - 1) {
    const extra = shuffled([...forRole, ...others]).find(
      (s) => !selected.some((x) => x.id === s.id)
    );
    if (!extra) break;
    selected.push(extra);
  }

  return [...selected.slice(0, count - 1), { ...boss, role }];
}
