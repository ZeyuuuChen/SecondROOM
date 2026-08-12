"use client";

import { useEffect, useState } from "react";

interface RoomThresholdProps {
  onDone: () => void;
}

const STEPS = ["FIRST ROOM", "REVIEWING THE ROOM...", "SECOND ROOM"] as const;

export function RoomThreshold({ onDone }: RoomThresholdProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStep(1), 280);
    const t2 = window.setTimeout(() => setStep(2), 520);
    const t3 = window.setTimeout(() => onDone(), 780);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
    // Intentionally once on mount — threshold is a one-shot transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="flex min-h-[100dvh] items-center justify-center bg-white animate-fade-in"
      role="status"
      aria-live="polite"
    >
      <div className="text-center">
        <div className="mx-auto mb-10 h-24 w-px bg-[var(--accent)] threshold-line" />
        <p className="text-sm font-semibold tracking-[0.28em] text-[var(--foreground)]">
          {STEPS[step]}
        </p>
      </div>
    </div>
  );
}
