import { cn } from "@/lib/utils";

export function SoroqMark({ className }: { className?: string }) {
  return (
    <img
      className={cn("size-9 shrink-0", className)}
      src="/assets/brand/soroq-mark-dark.svg"
      alt=""
      width="36"
      height="36"
    />
  );
}

export function Wordmark() {
  return (
    <img
      src="/assets/brand/soroq-horizontal-dark.svg"
      width="126"
      height="36"
      alt="Soroq"
    />
  );
}
