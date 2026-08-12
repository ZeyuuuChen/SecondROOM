"use client";

import type { Role, TrustProfile as Profile } from "@/lib/types";
import { useEffect, useState } from "react";

interface TrustProfileProps {
  profile: Profile;
  role: Role | null;
  onPlayAgain: () => void;
  onTryAnotherRole: () => void;
}

export function TrustProfile({
  profile,
  role,
  onPlayAgain,
  onTryAnotherRole,
}: TrustProfileProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const target = profile.scores.overall;
    let frame = 0;
    const frames = 36;
    const id = window.setInterval(() => {
      frame += 1;
      setDisplayScore(Math.round((target * frame) / frames));
      if (frame >= frames) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [profile.scores.overall]);

  const share = async () => {
    const text = `My AI Trust Profile: ${profile.title} — ${profile.scores.overall}/100\nTRUST / TRAP · "Trust faster. Check smarter."`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "TRUST / TRAP", text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col justify-center px-4 py-10">
      <div className="card-surface noise relative overflow-hidden p-8 md:p-12 animate-fade-up">
        <p className="text-xs font-semibold tracking-[0.25em] text-black/40">
          YOUR AI TRUST PROFILE
          {role ? ` · ${role.toUpperCase()}` : ""}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          {profile.title}
        </h2>
        <p className="mt-3 max-w-lg text-lg text-black/60">{profile.blurb}</p>

        <div className="mt-8 flex items-end gap-3">
          <p className="text-7xl font-semibold tracking-tight tabular-nums md:text-8xl">
            {displayScore}
          </p>
          <p className="mb-3 text-2xl text-black/35">/ 100</p>
        </div>

        <div className="mt-8 space-y-3">
          <Meter label="Accuracy" value={profile.scores.accuracy} />
          <Meter label="Speed" value={profile.scores.speed} />
          <Meter label="Calibration" value={profile.scores.calibration} />
          <Meter
            label="Investigation efficiency"
            value={profile.scores.investigationEfficiency}
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-black/[0.04] p-4">
            <p className="text-[11px] tracking-[0.18em] text-black/40">
              YOUR SUPERPOWER
            </p>
            <p className="mt-2 text-sm leading-relaxed">{profile.superpower}</p>
          </div>
          <div className="rounded-2xl bg-black/[0.04] p-4">
            <p className="text-[11px] tracking-[0.18em] text-black/40">
              YOUR WEAKNESS
            </p>
            <p className="mt-2 text-sm leading-relaxed">{profile.weakness}</p>
          </div>
        </div>

        <div className="mt-10 rounded-[24px] bg-[var(--card-ink)] px-6 py-7 text-white">
          <p className="text-lg font-medium leading-snug">
            We don&apos;t want people to trust AI less.
          </p>
          <p className="mt-2 text-lg font-medium leading-snug text-white/70">
            We want people to know when to trust it.
          </p>
          <p className="mt-5 text-sm font-semibold tracking-[0.22em] text-[var(--trust)]">
            TRUST FASTER. CHECK SMARTER.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onPlayAgain}
            className="focus-ring flex-1 rounded-full bg-[var(--card-ink)] px-6 py-4 font-semibold text-white"
          >
            PLAY AGAIN
          </button>
          <button
            type="button"
            onClick={share}
            className="focus-ring flex-1 rounded-full border border-black/15 px-6 py-4 font-semibold"
          >
            {copied ? "COPIED" : "SHARE PROFILE"}
          </button>
          <button
            type="button"
            onClick={onTryAnotherRole}
            className="focus-ring flex-1 rounded-full border border-black/15 px-6 py-4 font-semibold"
          >
            TRY ANOTHER ROLE
          </button>
        </div>
      </div>
    </section>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-black/55">{label}</span>
        <span className="font-semibold tabular-nums">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-black/10">
        <div
          className="h-full rounded-full bg-[var(--card-ink)] transition-[width] duration-700"
          style={{ width: `${Math.max(4, value)}%` }}
        />
      </div>
    </div>
  );
}
