import { identityOf } from "@/components/console/patch-detail/helpers/identityOf";
import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { PatchHealthPanel } from "@/components/console/shell/PatchHealthPanel";
import type { PatchDetailPageProps } from "@/types/console/patch-detail/PatchDetailPage";

export function PatchDetailPage({
    patchId,
    row,
    health,
    onRollback,
    onOpenDeviceHealth,
}: PatchDetailPageProps) {
    return (
        <div className="grid gap-4">
            {patchId && !row ? (
                <StateNotice
                    tone="warning"
                    message={`${patchId} is not one of this app's patches.`}
                />
            ) : null}
            <PatchHealthPanel
                patchId={patchId}
                delivery={row?.delivery ?? null}
                identity={identityOf(row, patchId)}
                loading={health.status === "loading" && !health.data}
                error={health.error ?? ""}
                raw={health.data}
                onRollback={onRollback}
                onOpenDeviceHealth={onOpenDeviceHealth}
            />
        </div>
    );
}
