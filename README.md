# TRUST / TRAP

**How much should you trust AI at work?**

Tinder-style trust calibration game for Claude Community Impact Lab Munich — Track: **Trust, but check**.

## Run

```bash
cd trust-trap
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No API key required for the full game / Demo Mode.

Optional Claude challenger (server-side only):

```bash
cp .env.example .env.local
# ANTHROPIC_API_KEY=...
```

## Demo Mode

Landing page → **DEMO**

Loads a curated 8-round sequence (high-confidence traps + Sign-off boss). Stable for stage demos — no network / API needed.

## Play flow

Landing → Role → 8 rounds (TRUST / INVESTIGATE / REJECT) → Boss Sign-off → AI Trust Profile

Keyboard: `←` Reject · `↓` Investigate · `→` Trust

## Stack

Next.js · TypeScript · Tailwind CSS · Lucide · local scenario data
