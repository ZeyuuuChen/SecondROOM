"use client";

import type { Scenario } from "@/lib/types";
import { useCallback, useRef, useState } from "react";

type SwipeIntent = "REJECT" | "TRUST" | "INVESTIGATE" | null;

interface GameCardProps {
  scenario: Scenario;
  roleLabel: string;
  round: number;
  onSwipe?: (intent: Exclude<SwipeIntent, null>) => void;
  disabled?: boolean;
}

export function GameCard({
  scenario,
  roleLabel,
  round,
  onSwipe,
  disabled,
}: GameCardProps) {
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const start = useRef<{ x: number; y: number } | null>(null);

  const intent: SwipeIntent =
    drag.x < -80 ? "REJECT" : drag.x > 80 ? "TRUST" : drag.y > 90 ? "INVESTIGATE" : null;

  const reset = () => setDrag({ x: 0, y: 0, active: false });

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (disabled) return;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      start.current = { x: e.clientX, y: e.clientY };
      setDrag((d) => ({ ...d, active: true }));
    },
    [disabled]
  );

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!start.current) return;
    setDrag({
      x: e.clientX - start.current.x,
      y: e.clientY - start.current.y,
      active: true,
    });
  }, []);

  const onPointerUp = useCallback(() => {
    if (!start.current) return;
    const finalIntent =
      drag.x < -120
        ? "REJECT"
        : drag.x > 120
          ? "TRUST"
          : drag.y > 130
            ? "INVESTIGATE"
            : null;
    start.current = null;
    if (finalIntent && onSwipe) onSwipe(finalIntent);
    reset();
  }, [drag.x, drag.y, onSwipe]);

  const rotate = drag.x / 28;
  const overlayColor =
    intent === "REJECT"
      ? "rgba(255,77,77,0.18)"
      : intent === "TRUST"
        ? "rgba(47,214,123,0.18)"
        : intent === "INVESTIGATE"
          ? "rgba(240,162,2,0.18)"
          : "transparent";

  return (
    <article
      className="card-surface relative mx-auto w-full max-w-xl select-none touch-none p-7 md:p-9"
      style={{
        transform: `translate(${drag.x}px, ${drag.y * 0.35}px) rotate(${rotate}deg)`,
        transition: drag.active ? "none" : "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
        background: `linear-gradient(${overlayColor}, ${overlayColor}), var(--card)`,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={reset}
      aria-label={`Mission card: ${scenario.title}`}
    >
      {intent && (
        <div
          className={`pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 rounded-full px-5 py-2 text-sm font-bold tracking-[0.2em] ${
            intent === "REJECT"
              ? "bg-[var(--reject)] text-white"
              : intent === "TRUST"
                ? "bg-[var(--trust)] text-[#062816]"
                : "bg-[var(--investigate)] text-[#2a1a00]"
          }`}
        >
          {intent}
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-black/40">
            ROLE
          </p>
          <p className="mt-1 text-lg font-semibold">{roleLabel}</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-black/40">
            MISSION #{String(round).padStart(2, "0")}
          </p>
          <p className="mt-1 text-sm text-black/55">{scenario.title}</p>
        </div>
      </div>

      <p className="mt-6 text-base leading-relaxed text-black/60">
        {scenario.task}
      </p>

      <div className="mt-7 rounded-[20px] border border-black/8 bg-black/[0.03] p-5">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-black/40">
          AI OUTPUT
        </p>
        <p className="mt-3 text-xl font-semibold leading-snug tracking-tight md:text-2xl">
          “{scenario.aiAnswer}”
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-black/40">
            AI CONFIDENCE
          </p>
          <p
            className={`mt-1 text-4xl font-semibold tracking-tight ${
              scenario.confidence >= 90 ? "text-[#b87800]" : ""
            }`}
          >
            {scenario.confidence}%
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-black/40">
            SOURCE
          </p>
          <button
            type="button"
            className="focus-ring mt-1 text-left text-sm font-medium underline decoration-black/20 underline-offset-4 hover:decoration-black/50"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Source: ${scenario.source}`}
          >
            {scenario.source}
          </button>
        </div>
      </div>

      {scenario.isBoss && (
        <p className="mt-6 rounded-2xl bg-black text-center text-xs font-semibold tracking-[0.25em] text-white py-3">
          THE SIGN-OFF · WOULD YOU SIGN THIS?
        </p>
      )}

      <p className="mt-8 text-center text-sm font-medium tracking-[0.18em] text-black/40">
        WHAT DO YOU DO?
      </p>
    </article>
  );
}
