import { healthOf, rate } from "@/components/console/helpers/health";
import { PULSE_LENGTH } from "@/constants/console/shell";
import { type AppDigest, type AppHealth, type AppSummary } from "@/types/console/shell";

export function digestApp(app: Pick<AppSummary, "analytics" | "view">): AppDigest {
    const state = app.analytics;
    const view = app.view;

    const empty: AppDigest = {
        health: "unknown",
        verdict: "",
        successRate: null,
        booted: 0,
        failed: 0,
        patches: 0,
        releases: 0,
        rolledBack: 0,
        failing: [],
        pulse: [],
    };

    if (!state || state.status === "idle" || state.status === "loading" || !view) {
        return { ...empty, health: "loading", verdict: "Checking device reports…" };
    }

    if (view.unavailable) {
        return { ...empty, verdict: "Device reports could not be read" };
    }

    const rows = view.rows;
    const failing = rows.filter((row) => healthOf(row) === "failing");
    const releases = new Set(rows.map((row) => row.releaseId)).size;

    const pulse = [...rows]
        .sort((a, b) => a.releaseId.localeCompare(b.releaseId) || a.patchNumber - b.patchNumber)
        .slice(-PULSE_LENGTH);

    const { successfulDevices: booted, failedDevices: failed } = view.totals;

    const health: AppHealth = (() => {
        if (failing.length) return "failing";
        if (view.totals.observedPatches) return "healthy";

        return "silent";
    })();

    const verdict = (() => {
        if (failing.length) {
            if (failing.length === 1)
                return `Patch #${failing[0].patchNumber} is failing on ${failing[0].failedDevices} ${failing[0].failedDevices === 1 ? "device" : "devices"}`;

            return `${failing.length} patches are failing on devices`;
        }

        if (view.totals.observedPatches) return "All reporting patches are healthy";
        if (view.totals.patches) return "No device has reported yet";

        return "No updates published yet";
    })();

    return {
        health,
        verdict,
        successRate: rate(booted, failed),
        booted,
        failed,
        patches: view.totals.patches,
        releases,
        rolledBack: view.totals.rolledBackPatches,
        failing,
        pulse,
    };
}
