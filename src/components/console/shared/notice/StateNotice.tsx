import type { StateNoticeProps } from "@/types/console/shared/notice/StateNotice";
import { AlertCircle } from "lucide-react";

export function StateNotice({ tone, message }: StateNoticeProps) {
    const toneClass =
        tone === "error"
            ? "border-[#c0392b]/30 bg-destructive/10 text-destructive"
            : "border-warning/30 bg-warning/10 text-warning-foreground";

    return (
        <div
            role={tone === "error" ? "alert" : "status"}
            className={`rounded-md border px-3 py-2 text-sm leading-5 ${toneClass}`}
        >
            <div className="flex min-w-0 gap-2.5">
                <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                <p className="min-w-0 break-words">{message}</p>
            </div>
        </div>
    );
}
