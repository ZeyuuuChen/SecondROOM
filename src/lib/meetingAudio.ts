import meetingAudio from "@/data/meetingAudio.json";

export interface MeetingAudioLine {
  id: string;
  speaker: string;
  text: string;
  meetingTime: string;
  audioStart: number;
  audioEnd: number;
  claimIds: string[];
}

export interface MeetingAudioTrack {
  meetingId: string;
  title: string;
  audioUrl: string;
  durationSec: number;
  lines: MeetingAudioLine[];
}

export const MEETING_AUDIO = meetingAudio as MeetingAudioTrack;

export function parseTimestampToSeconds(ts: string): number {
  const parts = ts.split(":").map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

export function formatAudioTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/** Find first audio line matching a claim (or nearest by meeting clock). */
export function seekTimeForClaim(
  claimId: string,
  timestampStart: string
): number {
  const hit = MEETING_AUDIO.lines.find((l) => l.claimIds.includes(claimId));
  if (hit) return hit.audioStart;

  const target = parseTimestampToSeconds(timestampStart);
  let best = MEETING_AUDIO.lines[0];
  let bestDiff = Infinity;
  for (const line of MEETING_AUDIO.lines) {
    const t = parseTimestampToSeconds(line.meetingTime);
    const diff = Math.abs(t - target);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = line;
    }
  }
  return best?.audioStart ?? 0;
}

export function activeLineAt(time: number): MeetingAudioLine | undefined {
  return MEETING_AUDIO.lines.find(
    (l) => time >= l.audioStart && time < l.audioEnd + 0.15
  );
}
