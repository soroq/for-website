import { cn } from "@/lib/utils";

export function SoroqMark({ className }: { className?: string }) {
  return (
    <img
      className={cn("size-9 shrink-0", className)}
      src="/assets/brand/soroq-mark.svg"
      alt=""
      width="36"
      height="36"
    />
  );
}

export function Wordmark() {
  return (
    <>
      <img
        className="show-on-light"
        src="/assets/brand/soroq-horizontal.svg"
        width="126"
        height="36"
        alt="Soroq"
      />
      <img
        className="show-on-dark"
        src="/assets/brand/soroq-horizontal-dark.svg"
        width="126"
        height="36"
        alt="Soroq"
      />
    </>
  );
}
