import { healthOf } from "@/components/console/helpers/health";
import { compareVersionsDesc, shortId } from "@/components/console/helpers/model";
import { type InstallGroup, type PatchDeliveryRow } from "@/types/console/analytics";
import { type Patch, type Release } from "@/types/console/model";
import { type VersionInstalls, type VersionRow } from "@/types/console/versions";

export function groupKey(runtimeId: string, channel: string, version: string): string {
    return runtimeId ? `rt:${runtimeId}|${channel}` : `v:${version}|${channel}`;
}

export function installsOf(group: InstallGroup): VersionInstalls {
    const p = group.platforms;

    return {
        android: p ? (p.android ?? { devices: 0, active24h: 0, active7d: 0 }) : null,
        ios: p ? (p.ios ?? { devices: 0, active24h: 0, active7d: 0 }) : null,
        unattributed: p?.unknown?.devices ?? 0,
        total: group.devices,
        active24h: group.active24h,
        active7d: group.active7d,
        lastSeen: group.lastSeen,
        split: p !== null,
    };
}

export function buildVersionRows(input: {
    releases: Release[];
    patches: Patch[];
    installs: InstallGroup[] | null;
    delivery: PatchDeliveryRow[];
}): VersionRow[] {
    const releaseById = new Map(input.releases.map((r) => [r.id, r]));
    const deliveryByPatch = new Map(input.delivery.map((d) => [d.patchId, d]));
    const rows = new Map<string, VersionRow>();
    const assigned = new Set<string>();

    const ensure = (
        key: string,
        version: string,
        channel: string,
        runtimeId: string,
    ): VersionRow => {
        let row = rows.get(key);

        if (!row) {
            row = {
                key,
                version,
                disambiguator: "",
                channel,
                runtimeId,
                releases: [],
                platforms: [],
                installs: null,
                patches: { total: 0, live: 0, rolledBack: 0, failing: 0, latest: null },
                registeredAt: 0,
            };
            rows.set(key, row);
        }

        return row;
    };

    for (const group of input.installs ?? []) {
        const members = group.releaseIds
            .map((id) => releaseById.get(id))
            .filter((r): r is Release => Boolean(r));

        const version = group.version || members[0]?.version || "Unregistered build";

        const row = ensure(
            groupKey(group.runtimeId, group.channel, version),
            version,
            group.channel || "stable",
            group.runtimeId,
        );

        row.installs = installsOf(group);

        for (const release of members) {
            if (!assigned.has(release.id)) {
                row.releases.push(release);
                assigned.add(release.id);
            }
        }
    }

    for (const release of input.releases) {
        if (assigned.has(release.id)) continue;

        const row = ensure(
            groupKey(release.runtimeId, release.channel, release.version),
            release.version,
            release.channel,
            release.runtimeId,
        );

        row.releases.push(release);
        assigned.add(release.id);
    }

    const rowByRelease = new Map<string, VersionRow>();

    for (const row of rows.values()) {
        for (const release of row.releases) rowByRelease.set(release.id, row);
        row.releases.sort(
            (a, b) => a.platform.localeCompare(b.platform) || b.createdAt - a.createdAt,
        );
        row.platforms = [...new Set(row.releases.map((r) => r.platform))].sort();
        row.registeredAt = row.releases.reduce(
            (min, r) => (r.createdAt && (!min || r.createdAt < min) ? r.createdAt : min),
            0,
        );
    }

    applyPatches(input.patches, rowByRelease, deliveryByPatch);

    return sortedVersions([...rows.values()]);
}

function sortedVersions(rows: VersionRow[]) {
    const list = rows.sort(
        (a, b) => compareVersionsDesc(a.version, b.version) || b.registeredAt - a.registeredAt,
    );

    const seen = new Map<string, number>();
    for (const row of list) seen.set(row.version, (seen.get(row.version) ?? 0) + 1);

    for (const row of list) {
        if ((seen.get(row.version) ?? 0) > 1)
            row.disambiguator = row.runtimeId ? shortId(row.runtimeId, 8) : row.channel;
    }

    return list;
}

export function activeShares(rows: VersionRow[]): Map<string, number> | null {
    const total = rows.reduce((sum, row) => sum + (row.installs?.active24h ?? 0), 0);
    if (!total) return null;

    return new Map(rows.map((row) => [row.key, (row.installs?.active24h ?? 0) / total]));
}

export function versionOfRelease(rows: VersionRow[], releaseId: string): VersionRow | null {
    return rows.find((row) => row.releases.some((r) => r.id === releaseId)) ?? null;
}

function applyPatches(
    patches: Patch[],
    rowByRelease: Map<string, VersionRow>,
    deliveryByPatch: Map<string, PatchDeliveryRow>,
) {
    for (const patch of patches) {
        const row = rowByRelease.get(patch.releaseId);
        if (!row) continue;
        const delivery = deliveryByPatch.get(patch.id) ?? null;
        row.patches.total += 1;
        if (patch.rolledBack) row.patches.rolledBack += 1;
        else row.patches.live += 1;
        if (delivery && !patch.rolledBack && healthOf(delivery) === "failing")
            row.patches.failing += 1;
        const latest = row.patches.latest?.patch;

        if (
            !latest ||
            patch.createdAt > latest.createdAt ||
            (patch.createdAt === latest.createdAt && patch.number > latest.number)
        ) {
            row.patches.latest = { patch, delivery };
        }
    }
}
