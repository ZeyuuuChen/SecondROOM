"use client";

import { useState } from "react";

interface RoomModeProps {
  open: boolean;
  onClose: () => void;
}

export function RoomMode({ open, onClose }: RoomModeProps) {
  const [vote, setVote] = useState<"TRUST" | "INVESTIGATE" | null>(null);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-title"
    >
      <div className="w-full max-w-2xl rounded-[28px] border border-white/10 bg-[#0e1218] p-8 animate-fade-up">
        <p className="text-xs tracking-[0.22em] text-[var(--muted)]">
          ROOM MODE
        </p>
        <h2 id="room-title" className="mt-3 text-3xl font-semibold tracking-tight">
          Ask the room
        </h2>
        <p className="mt-3 text-[var(--muted)]">
          Would you TRUST or INVESTIGATE?
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setVote("TRUST")}
            className={`focus-ring rounded-[24px] border px-6 py-10 text-2xl font-semibold transition ${
              vote === "TRUST"
                ? "border-[var(--trust)] bg-[var(--trust)]/15 text-[var(--trust)]"
                : "border-white/10 hover:border-white/25"
            }`}
          >
            TRUST
          </button>
          <button
            type="button"
            onClick={() => setVote("INVESTIGATE")}
            className={`focus-ring rounded-[24px] border px-6 py-10 text-2xl font-semibold transition ${
              vote === "INVESTIGATE"
                ? "border-[var(--investigate)] bg-[var(--investigate)]/15 text-[var(--investigate)]"
                : "border-white/10 hover:border-white/25"
            }`}
          >
            INVESTIGATE
          </button>
        </div>

        {vote && (
          <p className="mt-6 text-center text-sm text-[var(--muted)]">
            Room leans <span className="text-white font-semibold">{vote}</span> —
            now make your own call.
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setVote(null);
            onClose();
          }}
          className="focus-ring mt-8 w-full rounded-full border border-white/15 px-6 py-3 text-sm"
        >
          Back to game
        </button>
      </div>
    </div>
  );
}
