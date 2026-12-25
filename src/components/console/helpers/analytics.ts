import { FAILURE_CLASS_TITLES } from "@/constants/console/analytics";
import { type ApiState, type JsonRecord } from "@/types/console";
import {
    type AnalyticsView,
    type InstallCount,
    type InstallGroup,
    type PatchDeliveryRow,
} from "@/types/console/analytics";

export function num(record: JsonRecord | null, key: string): number {
    const value = record?.[key];

    return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function str(record: JsonRecord | null, key: string): string {
    const value = record?.[key];

    return typeof value === "string" ? value.trim() : "";
}

export function asRecord(value: unknown): JsonRecord | null {
    return value && typeof value === "object" && !Array.isArray(value)
        ? (value as JsonRecord)
        : null;
}

export function adoptionLabel(observed: boolean, successful: number, failed: number): string {
    if (!observed) {
        return "no telemetry";
    }

    const reporting = successful + failed;

    if (reporting === 0) {
        return "no install reported";
    }

    return `${Math.round((successful / reporting) * 100)}%`;
}

export function buildAnalyticsView(state: ApiState<JsonRecord>): AnalyticsView {
    const empty: AnalyticsView["totals"] = {
        patches: 0,
        observedPatches: 0,
        successfulDevices: 0,
        failedDevices: 0,
        unverifiedDevices: 0,
        rolledBackPatches: 0,
    };

    if (state.status === "error") {
        return {
            unavailable: state.error || "Delivery analytics could not be read.",
            rows: [],
            installs: null,
            installsUnavailable: "",
            totals: empty,
            notice: "",
            summary: "",
        };
    }

    const payload = state.data;
    const rawRows = Array.isArray(payload?.patches) ? payload.patches : [];

    const rows: PatchDeliveryRow[] = rawRows
        .map(asRecord)
        .filter((row): row is JsonRecord => row !== null)
        .map((row) => {
            const observed = row.observed === true;
            const successfulDevices = num(row, "successful_devices");
            const failedDevices = num(row, "failed_devices");
            const classes = asRecord(row.failure_classes) ?? {};

            return {
                patchId: str(row, "patch_id"),
                patchNumber: num(row, "patch_number"),
                releaseId: str(row, "release_id"),
                channel: str(row, "channel"),
                track: str(row, "track"),
                rolledBack: row.rolled_back === true,
                observed,
                successfulDevices,
                failedDevices,
                verifiedSuccessfulDevices: num(row, "verified_successful_devices"),
                verifiedFailedDevices: num(row, "verified_failed_devices"),
                unverifiedDevices: num(row, "unverified_devices"),
                adoption: adoptionLabel(observed, successfulDevices, failedDevices),
                failureClasses: Object.entries(classes)
                    .map(([label, count]) => ({
                        label,
                        title: FAILURE_CLASS_TITLES[label] ?? label,
                        count: typeof count === "number" && Number.isFinite(count) ? count : 0,
                    }))
                    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
            };
        })
        .sort((a, b) => b.patchNumber - a.patchNumber);

    const serverTotals = asRecord(payload?.totals);

    const totals: AnalyticsView["totals"] = {
        patches: num(serverTotals, "patches"),
        observedPatches: num(serverTotals, "observed_patches"),
        successfulDevices: num(serverTotals, "successful_devices"),
        failedDevices: num(serverTotals, "failed_devices"),
        unverifiedDevices: num(serverTotals, "unverified_devices"),
        rolledBackPatches: num(serverTotals, "rolled_back_patches"),
    };

    return {
        unavailable: "",
        rows,
        installs: parseInstalls(payload?.devices),
        installsUnavailable: str(payload, "devices_unavailable"),
        totals,
        notice: str(payload, "notice"),
        summary: summarise(totals),
    };
}

export function installCount(record: JsonRecord): InstallCount {
    return {
        devices: num(record, "devices"),
        active24h: num(record, "active_24h"),
        active7d: num(record, "active_7d"),
    };
}

export function parseInstalls(raw: unknown): InstallGroup[] | null {
    if (!Array.isArray(raw)) {
        return null;
    }

    return raw
        .map(asRecord)
        .filter((row): row is JsonRecord => row !== null)
        .map((row) => {
            const releaseIds = Array.isArray(row.release_ids)
                ? row.release_ids.filter(
                      (id): id is string => typeof id === "string" && id.trim() !== "",
                  )
                : [];

            const single = str(row, "release_id");
            let platforms: InstallGroup["platforms"] = null;

            if (Array.isArray(row.platforms)) {
                platforms = {};

                for (const entry of row.platforms.map(asRecord)) {
                    const name = str(entry, "platform");

                    if (entry && (name === "android" || name === "ios" || name === "unknown")) {
                        platforms[name] = installCount(entry);
                    }
                }
            }

            return {
                runtimeId: str(row, "runtime_id"),
                channel: str(row, "channel"),
                version: str(row, "version"),
                releaseIds: (() => {
                    if (releaseIds.length) return releaseIds;
                    if (single) return [single];

                    return [];
                })(),
                devices: num(row, "devices"),
                active24h: num(row, "active_24h"),
                active7d: num(row, "active_7d"),
                lastSeen: str(row, "last_seen"),
                platforms,
            };
        });
}

export function summarise(totals: AnalyticsView["totals"]): string {
    if (totals.patches === 0) {
        return "No patches have been published for this app yet.";
    }

    const silent = totals.patches - totals.observedPatches;

    if (silent === totals.patches) {
        return `None of the ${totals.patches} patches has been reported on by any device.`;
    }

    const parts = [`${totals.observedPatches} of ${totals.patches} patches reported on`];

    if (silent > 0) {
        parts.push(`${silent} with no telemetry`);
    }

    if (totals.rolledBackPatches > 0) {
        parts.push(`${totals.rolledBackPatches} rolled back`);
    }

    return `${parts.join(", ")}.`;
}
