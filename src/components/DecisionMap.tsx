"use client";

import { statusLabel } from "@/lib/consensus";
import type { TruthItem } from "@/lib/meetingTruth";
import { useState } from "react";

interface DecisionMapProps {
  items: TruthItem[];
}

export function DecisionMap({ items }: DecisionMapProps) {
  const decisions = items.filter((t) => t.item.type === "DECISION");
  const [active, setActive] = useState<string | null>(
    decisions.find((d) => d.item.isCenterpiece)?.item.id ??
      decisions[0]?.item.id ??
      null
  );
  const selected = decisions.find((d) => d.item.id === active);

  return (
    <div className="border border-[var(--border)] bg-white p-6 shadow-sm md:p-8">
      <p className="text-[10px] tracking-[0.22em] text-[var(--muted)]">
        DECISION MAP
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight">
        Where AI and people agree.
      </h3>

      <div className="relative mt-8 h-72 border border-[var(--border)] bg-[var(--surface-2)]/60">
        <p className="absolute left-3 top-3 text-[10px] tracking-[0.16em] text-[var(--muted)]">
          HIGH HUMAN
        </p>
        <p className="absolute bottom-3 left-3 text-[10px] tracking-[0.16em] text-[var(--muted)]">
          LOW HUMAN
        </p>
        <p className="absolute bottom-3 right-3 text-[10px] tracking-[0.16em] text-[var(--muted)]">
          HIGH AI →
        </p>

        {decisions.map((d) => {
          const x = d.item.aiConfidence;
          const y = d.consensus;
          const risk =
            d.item.risk === "high" ? 18 : d.item.risk === "medium" ? 14 : 11;
          const color =
            d.status === "CONFIRMED"
              ? "var(--agree)"
              : d.status === "NEEDS_REVIEW"
                ? "var(--unclear)"
                : "var(--disagree)";
          const short =
            d.item.id === "dec-september"
              ? "Launch"
              : d.item.id === "dec-budget"
                ? "Budget"
                : d.item.id === "dec-migration"
                  ? "Migration"
                  : "Legal";
          return (
            <button
              key={d.item.id}
              type="button"
              onClick={() => setActive(d.item.id)}
              className={`absolute -translate-x-1/2 translate-y-1/2 rounded-full transition ${
                active === d.item.id ? "ring-1 ring-[var(--foreground)]" : ""
              }`}
              style={{
                left: `${10 + x * 0.8}%`,
                bottom: `${10 + y * 0.8}%`,
                width: risk,
                height: risk,
                background: color,
              }}
              aria-label={d.item.title}
              title={short}
            />
          );
        })}
      </div>

      {selected && (
        <div className="mt-5 animate-fade-up text-sm">
          <p className="font-semibold">{selected.item.title}</p>
          <p className="mt-2 text-[var(--muted)]">
            AI {selected.item.aiConfidence}% · Humans {selected.consensus}% ·{" "}
            {statusLabel(selected.status)}
          </p>
        </div>
      )}
    </div>
  );
}
