"use client";

import type { ReviewItem } from "@/lib/types";
import { useCallback, useRef, useState } from "react";

type SwipeIntent = "DISAGREE" | "AGREE" | "UNCLEAR" | null;

interface ReviewCardProps {
  item: ReviewItem;
  index: number;
  total: number;
  onSwipe?: (intent: Exclude<SwipeIntent, null>) => void;
  onOpenEvidence: () => void;
  disabled?: boolean;
}

export function ReviewCard({
  item,
  index,
  total,
  onSwipe,
  onOpenEvidence,
  disabled,
}: ReviewCardProps) {
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const start = useRef<{ x: number; y: number } | null>(null);

  const intent: SwipeIntent =
    drag.x < -80
      ? "DISAGREE"
      : drag.x > 80
        ? "AGREE"
        : drag.y > 90
          ? "UNCLEAR"
          : null;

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
        ? "DISAGREE"
        : drag.x > 120
          ? "AGREE"
          : drag.y > 130
            ? "UNCLEAR"
            : null;
    start.current = null;
    if (finalIntent && onSwipe) onSwipe(finalIntent);
    reset();
  }, [drag.x, drag.y, onSwipe]);

  const rotate = drag.x / 32;
  const overlayColor =
    intent === "DISAGREE"
      ? "rgba(201,122,122,0.16)"
      : intent === "AGREE"
        ? "rgba(111,191,143,0.16)"
        : intent === "UNCLEAR"
          ? "rgba(212,165,116,0.16)"
          : "transparent";

  return (
    <article
      className="card-surface relative mx-auto w-full max-w-xl select-none touch-none px-8 py-9 md:px-11 md:py-11"
      style={{
        transform: `translate(${drag.x}px, ${drag.y * 0.32}px) rotate(${rotate}deg)`,
        transition: drag.active
          ? "none"
          : "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
        background: `linear-gradient(${overlayColor}, ${overlayColor}), var(--card)`,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={reset}
      aria-label={`${item.type}: ${item.title}`}
    >
      {intent && (
        <div
          className={`pointer-events-none absolute left-1/2 top-7 -translate-x-1/2 px-4 py-1.5 text-xs font-bold tracking-[0.22em] ${
            intent === "DISAGREE"
              ? "bg-[var(--disagree)] text-white"
              : intent === "AGREE"
                ? "bg-[var(--agree)] text-[#0b1a12]"
                : "bg-[var(--unclear)] text-[#1f1408]"
          }`}
        >
          {intent}
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-black/40">
          {item.type}
        </p>
        <p className="font-mono text-xs tracking-[0.12em] text-black/40">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
      </div>

      <p className="mt-8 max-w-[18ch] text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[2.15rem]">
        {item.title}
      </p>

      <div className="mt-10 flex items-end justify-between gap-6 border-t border-black/10 pt-6">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-black/40">
            AI CONFIDENCE
          </p>
          <p className="mt-1 text-4xl font-semibold tracking-tight">
            {item.aiConfidence}%
          </p>
          <p className="mt-2 max-w-[16rem] text-xs leading-relaxed text-black/50">
            AI thinks this was a {item.type.toLowerCase()}.
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] tracking-[0.2em] text-black/40">SOURCE</p>
          <p className="mt-1 font-mono text-sm">
            {item.timestampStart}
          </p>
          <p className="text-sm text-black/55">{item.speakers[0]}</p>
          <button
            type="button"
            className="focus-ring mt-3 text-sm font-semibold tracking-wide underline decoration-black/20 underline-offset-4"
            onClick={(e) => {
              e.stopPropagation();
              onOpenEvidence();
            }}
          >
            Show me what was said →
          </button>
        </div>
      </div>

      <p className="mt-10 text-center text-[11px] tracking-[0.18em] text-black/35">
        WOULD YOU SIGN OFF ON THIS?
      </p>
    </article>
  );
}
