import { type ApiState, type JsonRecord } from "@/types/console";

export type AnalyticsAppOption = { id: string; name: string };

export type Props = {
    apps: AnalyticsAppOption[];
    selectedAppId: string;
    onSelectApp: (appId: string) => void;
    state: ApiState<JsonRecord>;
    view: AnalyticsView;
    canLoad: boolean;
    onRefresh: () => void;
    onOpenRollback: (patchId: string) => void;
};

export type Filter = "all" | "failing" | "silent" | "rolledBack";

export type PatchDeliveryRow = {
    patchId: string;
    patchNumber: number;
    releaseId: string;
    channel: string;
    track: string;
    rolledBack: boolean;
    /** False when NO device has ever reported on this patch. Every number below is then meaningless. */
    observed: boolean;
    successfulDevices: number;
    failedDevices: number;
    verifiedSuccessfulDevices: number;
    verifiedFailedDevices: number;
    unverifiedDevices: number;
    /**
     * The share of reporting devices that installed the patch, as a percentage string -- or the reason
     * there is no figure. NEVER "0%" for a patch nobody reported on.
     */
    adoption: string;
    failureClasses: Array<{ label: string; title: string; count: number }>;
};

export type InstallCount = { devices: number; active24h: number; active7d: number };

export type InstallGroup = {
    runtimeId: string;
    channel: string;
    version: string;
    releaseIds: string[];
    devices: number;
    active24h: number;
    active7d: number;
    lastSeen: string;
    /**
     * Per platform, as the server sent it. A platform the server did not list has NO entry -- not a zero
     * entry. `null` when the server predates the split.
     */
    platforms: { android?: InstallCount; ios?: InstallCount; unknown?: InstallCount } | null;
};

export type AnalyticsView = {
    /** Set when the payload could not be read. Not an empty fleet, and not a failing one. */
    unavailable: string;
    rows: PatchDeliveryRow[];
    /**
     * Installs per build. `null` when the server sent no device section at all (it predates install
     * counting, or the read failed -- then `installsUnavailable` says so). An empty list means no device
     * has checked in yet.
     */
    installs: InstallGroup[] | null;
    installsUnavailable: string;
    totals: {
        patches: number;
        observedPatches: number;
        successfulDevices: number;
        failedDevices: number;
        unverifiedDevices: number;
        rolledBackPatches: number;
    };
    /** The server's caveat about unverified telemetry, verbatim. Empty when there is none. */
    notice: string;
    /** A one-line summary that says what was NOT observed, rather than implying it was fine. */
    summary: string;
};
