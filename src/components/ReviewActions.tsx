"use client";

interface ReviewActionsProps {
  onDisagree: () => void;
  onUnclear: () => void;
  onAgree: () => void;
}

export function ReviewActions({
  onDisagree,
  onUnclear,
  onAgree,
}: ReviewActionsProps) {
  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-3 gap-3 px-4">
      <Action
        label="DISAGREE"
        mark="×"
        color="var(--disagree)"
        onClick={onDisagree}
        aria="Disagree. Keyboard left arrow."
      />
      <Action
        label="UNCLEAR"
        mark="?"
        color="var(--unclear)"
        onClick={onUnclear}
        aria="Mark unclear. Keyboard down arrow."
      />
      <Action
        label="AGREE"
        mark="✓"
        color="var(--agree)"
        onClick={onAgree}
        aria="Agree. Keyboard right arrow."
      />
    </div>
  );
}

function Action({
  label,
  mark,
  color,
  onClick,
  aria,
}: {
  label: string;
  mark: string;
  color: string;
  onClick: () => void;
  aria: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={aria}
      className="focus-ring flex flex-col items-center gap-2 border border-[var(--border)] bg-white px-3 py-4 shadow-sm transition hover:border-current hover:shadow-md active:scale-[0.98]"
    >
      <span
        className="flex h-11 w-11 items-center justify-center text-lg font-semibold"
        style={{ color }}
      >
        {mark}
      </span>
      <span className="text-[11px] font-semibold tracking-[0.18em]" style={{ color }}>
        {label}
      </span>
    </button>
  );
}
