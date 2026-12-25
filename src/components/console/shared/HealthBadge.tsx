import { HEALTH } from "@/constants/console/health";
import type { HealthBadgeProps } from "@/types/console/shared/HealthBadge";

export function HealthBadge({ health, suffix }: HealthBadgeProps) {
    return (
        <span className={`inline-flex items-center gap-2 ${HEALTH[health].text}`}>
            <span className={`size-2 shrink-0 rounded-full ${HEALTH[health].dot}`} />
            {HEALTH[health].label}
            {suffix ? <span className="text-muted-foreground">{suffix}</span> : null}
        </span>
    );
}
