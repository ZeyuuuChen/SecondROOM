"use client";

import type { ReviewItem } from "@/lib/types";
import {
  MEETING_AUDIO,
  activeLineAt,
  formatAudioTime,
  seekTimeForClaim,
  type MeetingAudioLine,
} from "@/lib/meetingAudio";
import { Pause, Play, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface EvidencePanelProps {
  item: ReviewItem;
  open: boolean;
  onClose: () => void;
}

export function EvidencePanel({ item, open, onClose }: EvidencePanelProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(MEETING_AUDIO.durationSec);

  const claimSeek = useMemo(
    () => seekTimeForClaim(item.id, item.timestampStart),
    [item.id, item.timestampStart]
  );

  const active = activeLineAt(currentTime);
  const relatedIds = useMemo(
    () =>
      new Set(
        MEETING_AUDIO.lines
          .filter((l) => l.claimIds.includes(item.id))
          .map((l) => l.id)
      ),
    [item.id]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!open) {
      audio.pause();
      return;
    }
    audio.currentTime = claimSeek;
    void audio.play().catch(() => undefined);
  }, [open, item.id, claimSeek]);

  useEffect(() => {
    if (!active?.id || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-line="${active.id}"]`);
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active?.id]);

  if (!open) return null;

  const jumpTo = (sec: number, autoplay = true) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = sec;
    setCurrentTime(sec);
    if (autoplay) {
      void audio.play().then(() => setPlaying(true)).catch(() => undefined);
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="evidence-title"
    >
      <div className="drawer-in flex h-full w-full max-w-xl flex-col border-l border-[var(--border)] bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-6 py-5">
          <div>
            <p className="text-[10px] tracking-[0.22em] text-[var(--muted)]">
              MEETING RECORD
            </p>
            <h2
              id="evidence-title"
              className="mt-2 text-2xl font-semibold tracking-tight"
            >
              What was actually said?
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {MEETING_AUDIO.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring p-2 text-[var(--muted)] hover:text-[var(--foreground)]"
            aria-label="Close evidence"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[var(--border)] bg-[var(--background)] px-6 py-4">
          <audio
            ref={audioRef}
            src={MEETING_AUDIO.audioUrl}
            preload="auto"
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-[var(--foreground)] text-white"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={() => jumpTo(claimSeek)}
              className="focus-ring border border-[var(--border)] bg-white px-3 py-2 text-xs font-semibold tracking-[0.12em]"
            >
              JUMP TO CLAIM · {item.timestampStart}
            </button>
            <p className="ml-auto font-mono text-xs text-[var(--muted)]">
              {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
            </p>
          </div>

          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={(e) => jumpTo(Number(e.target.value), playing)}
            className="mt-3 w-full accent-[var(--accent)]"
            aria-label="Scrub meeting audio"
          />
          <div className="relative mt-1 h-1 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full bg-[var(--accent)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Mock recording · click any line to jump
          </p>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto px-6 py-5">
          <p className="mb-4 text-[10px] tracking-[0.2em] text-[var(--muted)]">
            FULL TRANSCRIPT
          </p>
          <div className="space-y-1">
            {MEETING_AUDIO.lines.map((line) => (
              <TranscriptRow
                key={line.id}
                line={line}
                related={relatedIds.has(line.id)}
                active={active?.id === line.id}
                onJump={() => jumpTo(line.audioStart)}
              />
            ))}
          </div>

          <div className="mt-8 space-y-3 border-t border-[var(--border)] pt-6">
            <Layer
              label="AI INTERPRETATION"
              body={item.aiInterpretation}
              tone="ai"
            />
            <p className="pl-1 text-[var(--muted)]">↓</p>
            <Layer label="EVIDENCE" body={item.evidenceSays} tone="evidence" />
            {item.warning && (
              <>
                <p className="pl-1 text-[var(--muted)]">↓</p>
                <p className="border border-[var(--unclear)]/30 bg-[var(--unclear)]/10 px-4 py-3 text-sm tracking-wide text-[var(--unclear)]">
                  ⚠{" "}
                  {item.warning.includes("OVERSTAT")
                    ? "POSSIBLE OVERSTATEMENT"
                    : item.warning}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TranscriptRow({
  line,
  related,
  active,
  onJump,
}: {
  line: MeetingAudioLine;
  related: boolean;
  active: boolean;
  onJump: () => void;
}) {
  return (
    <button
      type="button"
      data-line={line.id}
      onClick={onJump}
      className={`focus-ring flex w-full gap-3 rounded-md px-2 py-3 text-left transition ${
        active
          ? "bg-[var(--accent)]/12 ring-1 ring-[var(--accent)]/40"
          : related
            ? "bg-[var(--evidence)]/20"
            : "hover:bg-black/[0.03]"
      }`}
    >
      <div className="w-14 shrink-0 font-mono text-[10px] tracking-wide text-[var(--muted)]">
        {line.meetingTime.slice(0, 5)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[var(--muted)]">
          {line.speaker.toUpperCase()}
          {related && (
            <span className="ml-2 text-[var(--evidence)]">· RELATED</span>
          )}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-[var(--foreground)]">
          “{line.text}”
        </p>
      </div>
    </button>
  );
}

function Layer({
  label,
  body,
  tone,
}: {
  label: string;
  body: string;
  tone: "ai" | "evidence";
}) {
  return (
    <div
      className={`px-4 py-3 ${
        tone === "ai"
          ? "border border-[var(--ai)]/25 bg-[var(--ai)]/8"
          : "border border-[var(--evidence)]/30 bg-[var(--evidence)]/10"
      }`}
    >
      <p className="text-[10px] tracking-[0.2em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-sm leading-relaxed">{body}</p>
    </div>
  );
}
