import { compareVersionsDesc } from "@/components/console/helpers/model";
import { type AppSummary } from "@/types/console/shell";

export function latestBuild(app: AppSummary): { version: string; devices: number } | null {
    const groups = app.view?.installs ?? [];

    const newest = [...groups]
        .filter((g) => g.devices > 0)
        .sort((a, b) => compareVersionsDesc(a.version, b.version))[0];

    return newest
        ? { version: newest.version || "Unregistered build", devices: newest.devices }
        : null;
}
