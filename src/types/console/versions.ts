import { type PatchDeliveryRow } from "@/types/console/analytics";
import { type Patch, type Platform, type Release } from "@/types/console/model";

export type PlatformInstalls = { devices: number; active24h: number; active7d: number };

export type VersionInstalls = {
    android: PlatformInstalls | null;
    ios: PlatformInstalls | null;
    /** Phones counted before installs were split by platform; they move to a platform on their next launch. */
    unattributed: number;
    /** Distinct phones on this build, as the server counted them (includes the unattributed). */
    total: number;
    active24h: number;
    active7d: number;
    lastSeen: string;
    /** False when the server predates the platform split: only the totals are known. */
    split: boolean;
};

export type VersionPatches = {
    total: number;
    live: number;
    rolledBack: number;
    failing: number;
    /** The newest patch on this version, with what devices reported about it (null if none reported). */
    latest: { patch: Patch; delivery: PatchDeliveryRow | null } | null;
};

export type VersionRow = {
    key: string;
    version: string;
    /** Set when two builds share a version string (re-registered): the short runtime tells them apart. */
    disambiguator: string;
    channel: string;
    runtimeId: string;
    releases: Release[];
    platforms: Platform[];
    installs: VersionInstalls | null;
    patches: VersionPatches;
    /** When the first release of this build was registered. */
    registeredAt: number;
};
