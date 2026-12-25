import { cn } from "@/lib/utils";

// The two halves share one outline, separated by a diagonal cut.
const LAYER = "M39 3H15C.5 3-2 24 12 24H14L22 16H14C10 16 11 11 15 11H31Z";

export function SoroqMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-9 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d={LAYER} />
      <path fill="#063df5" transform="rotate(180 20 20)" d={LAYER} />
    </svg>
  );
}
