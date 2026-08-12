#!/usr/bin/env python3
"""Generate mock meeting WAV + transcript JSON for SECOND ROOM demo."""

from __future__ import annotations

import json
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_WAV = ROOT / "public" / "audio" / "meeting-demo.wav"
OUT_JSON = ROOT / "src" / "data" / "meetingAudio.json"

# speaker -> macOS say voice
VOICES = {
    "Alexander": "Daniel",
    "Maria": "Samantha",
    "David": "Fred",
    "Lisa": "Karen",
    "Tom": "Albert",
}

# Compressed demo meeting (~2 min). meetingTime is display clock.
LINES = [
    {
        "speaker": "Alexander",
        "meetingTime": "00:01:05",
        "text": "Welcome everyone. Let's review Germany launch readiness.",
        "claimIds": [],
    },
    {
        "speaker": "Lisa",
        "meetingTime": "00:08:12",
        "text": "Germany is about 18 percent of European revenue today.",
        "claimIds": ["fact-revenue"],
    },
    {
        "speaker": "Tom",
        "meetingTime": "00:08:40",
        "text": "Yes, trailing twelve months, same as the board pack.",
        "claimIds": ["fact-revenue"],
    },
    {
        "speaker": "Tom",
        "meetingTime": "00:18:44",
        "text": "We need an extra 120 thousand euros for localized campaigns.",
        "claimIds": ["dec-budget"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "00:19:20",
        "text": "Approved. Take it from the EU growth buffer.",
        "claimIds": ["dec-budget"],
    },
    {
        "speaker": "Tom",
        "meetingTime": "00:20:05",
        "text": "Great. I'll update the forecast today.",
        "claimIds": ["dec-budget"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "00:41:10",
        "text": "Who can own the EU migration workstream?",
        "claimIds": ["dec-migration"],
    },
    {
        "speaker": "David",
        "meetingTime": "00:41:35",
        "text": "We can help, but we'd need infra capacity from Tom's team.",
        "claimIds": ["dec-migration"],
    },
    {
        "speaker": "Lisa",
        "meetingTime": "00:42:20",
        "text": "Product still needs to define the cutover criteria.",
        "claimIds": ["dec-migration"],
    },
    {
        "speaker": "David",
        "meetingTime": "00:42:50",
        "text": "So not a clean ownership handoff yet.",
        "claimIds": ["dec-migration"],
    },
    {
        "speaker": "Maria",
        "meetingTime": "00:52:08",
        "text": "I can help with the checklist.",
        "claimIds": ["act-checklist"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "00:52:30",
        "text": "Great, can you own it?",
        "claimIds": ["act-checklist"],
    },
    {
        "speaker": "Maria",
        "meetingTime": "00:52:45",
        "text": "Yes.",
        "claimIds": ["act-checklist"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "01:24:32",
        "text": "I think September could be our target.",
        "claimIds": ["dec-september", "dec-legal"],
    },
    {
        "speaker": "Maria",
        "meetingTime": "01:24:55",
        "text": "I'm not sure we're ready. Only if legal clears it.",
        "claimIds": ["dec-september", "dec-legal"],
    },
    {
        "speaker": "David",
        "meetingTime": "01:25:20",
        "text": "Then it's not really a final decision yet.",
        "claimIds": ["dec-september"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "01:25:45",
        "text": "Okay. Let's make September the target, but we'll confirm after legal review.",
        "claimIds": ["dec-september", "dec-legal"],
    },
    {
        "speaker": "Maria",
        "meetingTime": "01:26:10",
        "text": "Legal hasn't signed off yet. Sophie isn't even here.",
        "claimIds": ["dec-legal"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "01:26:35",
        "text": "Right, we still need that before we call it locked.",
        "claimIds": ["dec-legal"],
    },
    {
        "speaker": "Alexander",
        "meetingTime": "01:27:10",
        "text": "Alright, let's wrap. Thanks everyone.",
        "claimIds": [],
    },
]


def say_to_wav(text: str, voice: str, dest: Path) -> None:
    aiff = dest.with_suffix(".aiff")
    subprocess.run(
        ["say", "-v", voice, text, "-o", str(aiff)],
        check=True,
        capture_output=True,
    )
    # Prefer Samantha fallback if voice missing
    if not aiff.exists():
        subprocess.run(
            ["say", "-v", "Samantha", text, "-o", str(aiff)],
            check=True,
            capture_output=True,
        )
    subprocess.run(
        ["afconvert", "-f", "WAVE", "-d", "LEI16", str(aiff), str(dest)],
        check=True,
        capture_output=True,
    )


def read_wav(path: Path) -> tuple[bytes, int, int, int]:
    with wave.open(str(path), "rb") as w:
        return (
            w.readframes(w.getnframes()),
            w.getframerate(),
            w.getnchannels(),
            w.getsampwidth(),
        )


def silence(frames: int, channels: int, width: int) -> bytes:
    return b"\x00" * frames * channels * width


def main() -> None:
    OUT_WAV.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        chunks: list[bytes] = []
        rate = channels = width = None
        transcript = []
        cursor = 0.0
        gap = 0.35

        for i, line in enumerate(LINES):
            voice = VOICES.get(line["speaker"], "Samantha")
            wav_path = tmp_path / f"{i:02d}.wav"
            try:
                say_to_wav(line["text"], voice, wav_path)
            except subprocess.CalledProcessError:
                say_to_wav(line["text"], "Samantha", wav_path)

            frames, r, c, w = read_wav(wav_path)
            if rate is None:
                rate, channels, width = r, c, w
            duration = len(frames) / (r * c * w)
            transcript.append(
                {
                    "id": f"line-{i:02d}",
                    "speaker": line["speaker"],
                    "text": line["text"],
                    "meetingTime": line["meetingTime"],
                    "audioStart": round(cursor, 2),
                    "audioEnd": round(cursor + duration, 2),
                    "claimIds": line["claimIds"],
                }
            )
            chunks.append(frames)
            cursor += duration
            # pause between lines
            gap_frames = int(rate * gap)
            chunks.append(silence(gap_frames, channels, width))
            cursor += gap

        assert rate and channels and width
        with wave.open(str(OUT_WAV), "wb") as out:
            out.setnchannels(channels)
            out.setsampwidth(width)
            out.setframerate(rate)
            out.writeframes(b"".join(chunks))

        payload = {
            "meetingId": "product-launch-germany",
            "title": "Product Launch — Germany",
            "audioUrl": "/audio/meeting-demo.wav",
            "durationSec": round(cursor, 2),
            "lines": transcript,
        }
        OUT_JSON.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {OUT_WAV} ({payload['durationSec']}s)")
        print(f"Wrote {OUT_JSON} ({len(transcript)} lines)")


if __name__ == "__main__":
    main()
