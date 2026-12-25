import { APP_HEALTH_DOT } from "@/constants/console/shell";
import type { HealthDotProps } from "@/types/console/shell/HealthDot";

export function HealthDot({ health, className = "" }: HealthDotProps) {
    return (
        <span
            aria-hidden="true"
            className={`inline-block size-2 shrink-0 rounded-full ${APP_HEALTH_DOT[health]} ${className}`}
        />
    );
}
