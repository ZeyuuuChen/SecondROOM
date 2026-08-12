"use client";

import { useEffect } from "react";

interface ProjectBriefProps {
  open: boolean;
  onClose: () => void;
}

const CLAIMS = [
  {
    n: 1,
    title: "Launch the product in Germany in September.",
    type: "DECISION",
    ai: 92,
    human: 38,
    status: "CONFLICT",
    role: "Centerpiece — a condition rewritten as a decision",
  },
  {
    n: 2,
    title: "Maria will own the compliance checklist.",
    type: "ACTION",
    ai: 94,
    human: 100,
    status: "CONFIRMED",
    role: "AI got it right; humans confirm",
  },
  {
    n: 3,
    title: "Engineering owns the EU data migration.",
    type: "DECISION",
    ai: 89,
    human: 25,
    status: "CONFLICT",
    role: "Offered support read as sole ownership",
  },
  {
    n: 4,
    title: "Germany is 18% of our European revenue.",
    type: "FACT",
    ai: 91,
    human: 100,
    status: "CONFIRMED",
    role: "Clean, cross-confirmed fact",
  },
  {
    n: 5,
    title: "Increase Germany GTM budget by €120k.",
    type: "DECISION",
    ai: 94,
    human: 100,
    status: "CONFIRMED",
    role: "Explicit approval with named funding",
  },
  {
    n: 6,
    title: "Legal approval is already secured for September.",
    type: "DECISION",
    ai: 76,
    human: 0,
    status: "NOT CONFIRMED",
    role: "Pending approval stated as done",
  },
] as const;

const TRANSCRIPT: Array<{ speaker: string; text: string; key?: boolean }> = [
  { speaker: "Alexander", text: "I think September could be our target." },
  {
    speaker: "Maria",
    text: "I'm not sure we're ready — only if legal clears it.",
    key: true,
  },
  {
    speaker: "David",
    text: "Then it's not really a final decision yet.",
    key: true,
  },
  {
    speaker: "Alexander",
    text: "Okay. Let's make September the target, but we'll confirm after legal review.",
  },
];

const AUDIENCES: Array<{ who: string; pain: string; primary?: boolean }> = [
  {
    who: "The stakeholder who wasn't in the room",
    pain: "You inherit the AI's notes as fact, with no channel to push back before work starts.",
    primary: true,
  },
  {
    who: "The attendee who got flattened",
    pain: 'Your "only if legal clears it" became "the team agreed on September."',
  },
  {
    who: "The person who owns the outcome",
    pain: "You need to know which lines of a summary are load-bearing before you act on them.",
  },
];

const ACTS = [
  {
    act: "Act I",
    title: "The first room",
    steps: [
      "Landing — you weren't there, you can still have a say.",
      "Select a recorded meeting you were left out of.",
      "Read the AI's version: decisions, facts, actions.",
    ],
  },
  {
    act: "Act II",
    title: "The threshold",
    steps: [
      "A deliberate pause — leaving the AI's version behind.",
      "See who else is reviewing, and how far they got.",
    ],
  },
  {
    act: "Act III",
    title: "The second room",
    steps: [
      "One claim at a time: Agree, Unclear, or Disagree — with evidence.",
      "Compare room votes to AI confidence.",
      "Meeting truth: map, timeline, post-meeting signal.",
      "See what your review changed in the record.",
    ],
  },
] as const;

function statusColor(status: string) {
  if (status === "CONFIRMED") return "var(--agree)";
  if (status === "CONFLICT") return "var(--disagree)";
  return "var(--unclear)";
}

export function ProjectBrief({ open, onClose }: ProjectBriefProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(23,22,26,0.45)] p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-brief-title"
      onClick={onClose}
    >
      <div
        className="card-surface animate-fade-up relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:px-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
              PROJECT BRIEF
            </p>
            <h2
              id="project-brief-title"
              className="mt-1 text-xl font-semibold tracking-[-0.03em] sm:text-2xl"
            >
              What SECOND ROOM is
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring shrink-0 rounded-sm border border-[var(--border)] px-3 py-2 text-xs font-medium tracking-[0.14em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
          >
            CLOSE · ESC
          </button>
        </header>

        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <p className="max-w-2xl text-base leading-relaxed text-[var(--muted)]">
            Meeting AI already writes the summary everyone acts on — and nobody
            checks it. Second Room is the room that opens after the meeting: it
            takes each claim the AI extracted, puts the original audio and
            transcript next to it, and asks the people who care — including the
            ones who never got invited — to agree, flag, or dispute it.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--foreground)]/80">
            What comes out is not a prettier summary. It&apos;s a record of
            which claims survived human review.
          </p>

          {/* Centerpiece */}
          <section className="mt-10 rounded-sm border border-[var(--border)] bg-[var(--surface-2)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--muted)]">
                CLAIM 1 OF 6 · PRODUCT LAUNCH — GERMANY · 01:24:32
              </p>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--disagree)]">
                STATUS: CONFLICT
              </p>
            </div>
            <p className="mt-4 text-xl font-semibold leading-snug tracking-[-0.03em] sm:text-2xl">
              &ldquo;Launch the product in Germany in September.&rdquo;
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--accent)]">
                  92%
                </p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[var(--muted)]">
                  AI CONFIDENCE
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  The AI wrote: the team agreed to target September for launch.
                </p>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--disagree)]">
                  38%
                </p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[var(--muted)]">
                  HUMAN CONSENSUS
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  The room said: September is tentative, subject to legal
                  review.
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--muted)]">
                WHAT THE RECORDING CONTAINS
              </p>
              {TRANSCRIPT.map((line) => (
                <div key={line.speaker + line.text} className="flex gap-3">
                  <span className="w-20 shrink-0 font-mono text-[11px] text-[var(--muted)]">
                    {line.speaker}
                  </span>
                  <span
                    className={`text-sm leading-relaxed ${
                      line.key
                        ? "rounded-sm bg-white/80 px-2 py-0.5 text-[var(--foreground)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {line.text}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 border-l-2 border-[var(--unclear)] pl-3 text-sm leading-relaxed text-[var(--foreground)]/85">
              A conditional agreement became an unconditional decision. That
              single sentence is what a downstream team would build a launch
              plan on.
            </p>
          </section>

          {/* Who */}
          <section className="mt-12">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">
              Who it&apos;s for
            </h3>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {AUDIENCES.map((a) => (
                <div key={a.who}>
                  <div
                    className="mb-3 h-0.5 w-7"
                    style={{
                      background: a.primary
                        ? "var(--accent)"
                        : "var(--border)",
                    }}
                  />
                  <p className="text-sm font-semibold leading-snug">{a.who}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {a.pain}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* How */}
          <section className="mt-12">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">
              How it works
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Nine screens in three acts. Keyboard: ← Disagree · ↓ Unclear · →
              Agree · E Evidence · Esc Close.
            </p>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {ACTS.map((act) => (
                <div key={act.act}>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)]">
                    {act.act.toUpperCase()}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{act.title}</p>
                  <ul className="mt-3 space-y-2">
                    {act.steps.map((step) => (
                      <li
                        key={step}
                        className="text-sm leading-relaxed text-[var(--muted)]"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Demo path */}
          <section className="mt-12">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">
              The demo path
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <MiniStat n="6" label="Claims" />
              <MiniStat n="3" label="Confirmed" tone="agree" />
              <MiniStat n="2" label="Conflicts" tone="disagree" />
              <MiniStat n="1" label="Not confirmed" tone="unclear" />
            </div>
            <div className="mt-5 overflow-x-auto rounded-sm border border-[var(--border)]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] text-[10px] tracking-[0.14em] text-[var(--muted)]">
                    <th className="px-3 py-2.5 font-medium">#</th>
                    <th className="px-3 py-2.5 font-medium">CLAIM</th>
                    <th className="px-3 py-2.5 font-medium">AI</th>
                    <th className="px-3 py-2.5 font-medium">HUMAN</th>
                    <th className="px-3 py-2.5 font-medium">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {CLAIMS.map((c) => (
                    <tr
                      key={c.n}
                      className="border-b border-[var(--border)] last:border-0"
                    >
                      <td className="px-3 py-3 font-mono text-[var(--muted)]">
                        {c.n}
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-medium leading-snug">{c.title}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                          {c.role}
                        </p>
                      </td>
                      <td className="px-3 py-3 font-mono text-[var(--accent)]">
                        {c.ai}%
                      </td>
                      <td className="px-3 py-3 font-mono">{c.human}%</td>
                      <td
                        className="px-3 py-3 font-mono text-[11px] tracking-[0.08em]"
                        style={{ color: statusColor(c.status) }}
                      >
                        {c.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Claims 1 and 3 are the whole argument: the AI is most confident
              exactly where the room was least settled.
            </p>
          </section>

          {/* Business */}
          <section className="mt-12">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">
              The commercial logic
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              We don&apos;t sell a better meeting summary. We sell the right to
              challenge whether an AI summary can be treated as a decision. The
              buyer is whoever owns the downside — Legal, Compliance, PMO, a
              product lead — when a confident but wrong sentence becomes a
              launch plan.
            </p>
          </section>

          {/* Honest split */}
          <section className="mt-12 grid gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--muted)]">
                ACTUALLY BUILT
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Full nine-screen flow, keyboard review, evidence panel with
                timestamped transcript and audio, consensus math, AI/human
                mismatch detection, decision map, timeline, post-meeting
                signal, and closing impact summary.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--muted)]">
                STAGED FOR THE DEMO
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Other reviewers&apos; votes are preset. No live upload or
                transcription pipeline — audio is pre-generated. Secondary
                meetings reuse the same six claims. Demo runs without an API
                key.
              </p>
            </div>
          </section>

          <p className="mt-10 font-mono text-[11px] tracking-[0.12em] text-[var(--muted)]">
            github.com/ZeyuuuChen/SecondROOM
          </p>
        </div>
      </div>
    </div>
  );
}

function MiniStat({
  n,
  label,
  tone,
}: {
  n: string;
  label: string;
  tone?: "agree" | "disagree" | "unclear";
}) {
  const color =
    tone === "agree"
      ? "var(--agree)"
      : tone === "disagree"
        ? "var(--disagree)"
        : tone === "unclear"
          ? "var(--unclear)"
          : "var(--foreground)";
  return (
    <div>
      <p
        className="text-2xl font-semibold tracking-[-0.04em]"
        style={{ color }}
      >
        {n}
      </p>
      <p className="mt-1 text-[10px] tracking-[0.14em] text-[var(--muted)]">
        {label.toUpperCase()}
      </p>
    </div>
  );
}
