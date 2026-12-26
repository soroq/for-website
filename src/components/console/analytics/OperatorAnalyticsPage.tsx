import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { useDelivery } from "@/hooks/console/useDelivery";
import { type Props } from "@/types/console/analytics";
import { AnalyticsHeading } from "./AnalyticsHeading";
import { AppChoices } from "./AppChoices";
import { Delivery } from "./Delivery";
import { HealthSummary } from "./HealthSummary";
import { ReleaseHistory } from "./ReleaseHistory";

export function OperatorAnalyticsPage({
    apps,
    selectedAppId,
    onSelectApp,
    state,
    view,
    canLoad,
    onRefresh,
    onOpenRollback,
}: Props) {
    const loading = state.status === "loading";
    const ready = state.status === "ready" && !view.unavailable;
    const delivery = useDelivery(view, ready);

    const {
        verdict,
        setFilter,
        setSelectedPatchId,
        failingLive,
        overall,
        releases,
        counts,
        selectedPatchId,
    } = delivery;

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
            <AnalyticsHeading
                selectedAppId={selectedAppId}
                onSelectApp={onSelectApp}
                apps={apps}
                onRefresh={onRefresh}
                canLoad={canLoad}
                loading={loading}
                state={state}
            />

            {!selectedAppId ? (
                <AppChoices
                    apps={apps}
                    onSelectApp={onSelectApp}
                />
            ) : null}

            {state.error ? (
                <StateNotice
                    tone="error"
                    message={state.error}
                />
            ) : null}
            {view.unavailable ? (
                <StateNotice
                    tone="warning"
                    message={view.unavailable}
                />
            ) : null}
            {selectedAppId && loading && !ready ? (
                <div
                    className="grid gap-3"
                    aria-hidden="true"
                >
                    <div className="h-20 animate-pulse rounded-lg bg-secondary" />
                    <div className="h-40 animate-pulse rounded-lg bg-muted" />
                </div>
            ) : null}

            {selectedAppId && ready && verdict ? (
                <>
                    <HealthSummary
                        verdict={verdict}
                        setFilter={setFilter}
                        setSelectedPatchId={setSelectedPatchId}
                        failingLive={failingLive}
                        overall={overall}
                        view={view}
                    />
                    {releases.length ? (
                        <ReleaseHistory
                            counts={counts}
                            releases={releases}
                            selectedPatchId={selectedPatchId}
                            setSelectedPatchId={setSelectedPatchId}
                        />
                    ) : null}
                    <Delivery
                        delivery={delivery}
                        onOpenRollback={onOpenRollback}
                    />
                    {view.notice ? (
                        <p className="text-xs leading-5 text-muted-foreground">{view.notice}</p>
                    ) : null}
                </>
            ) : null}
        </div>
    );
}
