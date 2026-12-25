import { type RollbackGuard, type RollbackGuardInput } from "@/types/console/rollback";

export function rollbackGuard(input: RollbackGuardInput): RollbackGuard {
    const target = input.target.trim();
    const patch = input.appPatches.find((p) => p.id === target) ?? null;

    const blocked = (reason: string, tone: RollbackGuard["tone"] = "info"): RollbackGuard => ({
        armed: false,
        reason,
        tone,
        patch,
    });

    if (!input.signedIn) return blocked("Sign in to roll back a patch.");
    if (!target) return blocked("Choose a patch first.");
    if (!patch)
        return blocked(
            `${target} is not one of ${input.appName || input.appId}'s patches.`,
            "error",
        );
    if (patch.rolledBack) return blocked(`Patch #${patch.number} is already rolled back.`);

    if (input.health.patchId !== target || input.health.status === "idle") {
        return blocked("Loading what devices reported about this patch…");
    }

    if (input.health.status === "loading")
        return blocked("Loading what devices reported about this patch…");

    if (input.health.status === "error") {
        return blocked(
            "Device reports for this patch could not be loaded. Refresh and try again.",
            "error",
        );
    }

    if (input.confirmation.trim() !== target) return blocked("Type the patch id to confirm.");
    if (input.submitting) return blocked("Rolling back…");

    return { armed: true, reason: "", tone: "info", patch };
}
