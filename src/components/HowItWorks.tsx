"use client";

interface HowItWorksProps {
  open: boolean;
  onClose: () => void;
}

export function HowItWorks({ open, onClose }: HowItWorksProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-title"
    >
      <div className="card-surface relative w-full max-w-xl p-8 animate-fade-up">
        <button
          type="button"
          onClick={onClose}
          className="focus-ring absolute right-5 top-5 rounded-full px-3 py-1 text-sm text-black/50 hover:text-black"
          aria-label="Close how it works"
        >
          Close
        </button>
        <p className="text-xs font-semibold tracking-[0.22em] text-black/40">
          HOW IT WORKS
        </p>
        <h2 id="how-title" className="mt-3 text-3xl font-semibold tracking-tight">
          Trust faster. Check smarter.
        </h2>
        <ol className="mt-6 space-y-4 text-[15px] leading-relaxed text-black/70">
          <li>
            <strong className="text-black">1. Face an AI work answer</strong>
            <br />
            Each card is a realistic workplace claim with confidence and a source.
          </li>
          <li>
            <strong className="text-black">2. Choose under pressure</strong>
            <br />
            TRUST, INVESTIGATE, or REJECT — with limited time and tokens.
          </li>
          <li>
            <strong className="text-black">3. Investigation buys evidence</strong>
            <br />
            Not the answer. You still make the call.
          </li>
          <li>
            <strong className="text-black">4. Get your AI Trust Profile</strong>
            <br />
            Accuracy, speed, calibration, and investigation efficiency.
          </li>
        </ol>
        <p className="mt-6 rounded-2xl bg-black/[0.04] px-4 py-3 text-sm text-black/60">
          Keyboard: ← Reject · ↓ Investigate · → Trust
        </p>
      </div>
    </div>
  );
}
