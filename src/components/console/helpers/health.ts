import { type PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";

export function healthOf(row: PatchDeliveryRow): Health {
    if (row.rolledBack) return "rolledBack";
    if (row.failedDevices > 0) return "failing";
    if (!row.observed || row.successfulDevices + row.failedDevices === 0) return "silent";

    return "healthy";
}

export function rate(ok: number, failed: number): number | null {
    return ok + failed ? ok / (ok + failed) : null;
}

export function pct(value: number | null): string {
    if (value === null) return "—";
    const p = value * 100;

    return `${Number.isInteger(p) ? p : p.toFixed(1)}%`;
}

export function patchHealth(delivery: PatchDeliveryRow | null, rolledBack: boolean): Health {
    if (delivery) return healthOf(delivery);

    return rolledBack ? "rolledBack" : "silent";
}
