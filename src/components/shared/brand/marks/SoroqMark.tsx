import { cn } from "@/lib/utils";
import Image from "next/image";

export function SoroqMark({ className }: { className?: string }) {
    return (
        <Image
            unoptimized
            loading="eager"
            className={cn("size-9 shrink-0", className)}
            src="/assets/brand/soroq-mark.svg"
            alt=""
            width="36"
            height="36"
        />
    );
}
