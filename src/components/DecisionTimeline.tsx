"use client";

import type { TruthItem } from "@/lib/meetingTruth";

interface DecisionTimelineProps {
  item: TruthItem;
}

export function DecisionTimeline({ item }: DecisionTimelineProps) {
  const steps = [
    {
      t: item.item.timestampStart.slice(0, 5),
      label: "Meeting discussion",
      detail: item.item.transcript[0]
        ? `${item.item.transcript[0].speaker}: “${item.item.transcript[0].text}”`
        : "Discussion in room",
    },
    {
      t: item.item.timestampEnd.slice(0, 5),
      label: "AI interpretation",
      detail: item.item.aiInterpretation,
    },
    ...item.votes.map((v) => ({
      t: "Later",
      label: `${v.reviewerId === "you" ? "You" : v.reviewerId}: ${v.decision}`,
      detail: v.reason ?? "Review recorded",
    })),
    {
      t: "Now",
      label: `Consensus ${item.consensus}%`,
      detail: item.item.evidenceSays,
    },
  ];

  return (
    <div className="border border-[var(--border)] bg-white p-6 shadow-sm md:p-8">
      <p className="text-[10px] tracking-[0.22em] text-[var(--muted)]">
        TIMELINE
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight">
        {item.item.title}
      </h3>
      <ol className="mt-8">
        {steps.map((s, i) => (
          <li key={`${s.t}-${i}`} className="relative flex gap-4 pb-7 last:pb-0">
            {i < steps.length - 1 && (
              <span className="absolute left-[5px] top-3 h-[calc(100%-6px)] w-px bg-[var(--border)]" />
            )}
            <span className="relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--foreground)]/70" />
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--muted)]">
                {s.t}
              </p>
              <p className="mt-1 font-semibold">{s.label}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
