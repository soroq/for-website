import { AppOverviewPage } from "@/components/console/overview/AppOverviewPage";
import { PatchDetailPage } from "@/components/console/patch-detail/PatchDetailPage";
import { RollbackPage } from "@/components/console/patch-detail/RollbackPage";
import { PatchesPage } from "@/components/console/patches/PatchesPage";
import { ReleaseDetail } from "@/components/console/releases/ReleaseDetail";
import { ReleasesPage } from "@/components/console/releases/ReleasesPage";
import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { HOME_ROUTE } from "@/constants/console/route";
import type { DashboardProps } from "@/types/console/dashboard";
import { type AppSummary } from "@/types/console/shell";

function Releases({ dashboard, current }: DashboardProps & { current: AppSummary }) {
    const { route, openVersion, patchRows, go, openPatch, openRollback, data, versions } =
        dashboard;

    if (route.releaseId) {
        if (openVersion)
            return (
                <ReleaseDetail
                    version={openVersion}
                    patchRows={patchRows}
                    onBack={() => go({ tab: "releases" })}
                    onInspect={openPatch}
                    onRollback={openRollback}
                />
            );
        if (data.releasesState.status === "ready")
            return (
                <StateNotice
                    tone="warning"
                    message={`Release ${route.releaseId} is not one of ${current.name}'s releases.`}
                />
            );

        return null;
    }

    return (
        <ReleasesPage
            versions={versions}
            patchRows={patchRows}
            loading={data.releasesState.status === "loading" && !data.releasesState.data}
            onOpenRelease={(releaseId) => go({ tab: "releases", releaseId })}
        />
    );
}

export function AppSection({ dashboard, current }: DashboardProps & { current: AppSummary }) {
    const {
        data,
        route,
        patchRows,
        go,
        versions,
        openPatch,
        openRollback,
        openPatchRow,
        auth,
        navigate,
    } = dashboard;

    const patchesLoading = data.patchesState.status === "loading" && !data.patchesState.data;

    switch (route.tab) {
        case "releases":
            return (
                <Releases
                    dashboard={dashboard}
                    current={current}
                />
            );
        case "patches":
            return (
                <PatchesPage
                    rows={patchRows}
                    versions={versions}
                    loading={patchesLoading}
                    error={data.patchesState.error ?? ""}
                    onInspect={openPatch}
                    onRollback={openRollback}
                />
            );
        case "health":
            return (
                <PatchDetailPage
                    patchId={route.patchId}
                    row={patchesLoading ? null : openPatchRow}
                    health={data.patchHealth}
                    onRollback={() => openRollback(route.patchId)}
                    onOpenDeviceHealth={() => go({ tab: "analytics" })}
                />
            );
        case "rollback":
            return (
                <RollbackPage
                    key={route.patchId}
                    appId={current.id}
                    appName={current.name}
                    patchId={route.patchId}
                    rows={patchRows}
                    health={data.patchHealth}
                    healthFor={data.patchHealthFor}
                    rollbackState={data.rollbackState}
                    signedIn={auth.signedIn}
                    onChoose={(patchId) =>
                        navigate(
                            { ...HOME_ROUTE, appId: current.id, tab: "rollback", patchId },
                            { replace: true },
                        )
                    }
                    onRollback={(patchId) => data.rollback(patchId, current.id)}
                />
            );
        case "overview":
        case "analytics":
        case "ownership":
        case "billing":
        case "developer":
        case "trust":
            return <Overview dashboard={dashboard} />;
    }
}

function Overview({ dashboard }: DashboardProps) {
    const { digest, view, versions, go, openRollback } = dashboard;

    return (
        <AppOverviewPage
            digest={digest}
            versions={versions}
            installsUnavailable={view?.installsUnavailable ?? ""}
            installsLoading={!view}
            onOpenDeviceHealth={() => go({ tab: "analytics" })}
            onOpenVersion={(row) => go({ tab: "releases", releaseId: row.releases[0]?.id ?? "" })}
            onOpenRollback={openRollback}
            onOpenReleases={() => go({ tab: "releases" })}
        />
    );
}
