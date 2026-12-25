import { PatchDetails } from "@/components/console/analytics/PatchDetails";
import { Overlay } from "@/components/shared/overlay";
import type { DeliveryProps } from "@/types/console/analytics/Delivery";
import { DeliveryFilters } from "./DeliveryFilters";
import { DeliveryTable } from "./DeliveryTable";

export function Delivery({ delivery, onOpenRollback }: DeliveryProps) {
    const {
        inlineDetails,
        selected,
        filter,
        setFilter,
        query,
        setQuery,
        rows,
        counts,
        orderedFiltered,
        selectedPatchId,
        setSelectedPatchId,
    } = delivery;

    const details = selected && (
        <PatchDetails
            row={selected}
            onClose={() => setSelectedPatchId("")}
            onOpenRollback={onOpenRollback}
        />
    );

    function renderDetails() {
        if (inlineDetails)
            return (
                <aside className="sticky top-24 self-start rounded-lg border border-border bg-card p-5">
                    {details || (
                        <>
                            <p className="text-sm font-semibold">Patch details</p>
                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                Select a patch in the timeline or table to review device reports and
                                rollback options.
                            </p>
                        </>
                    )}
                </aside>
            );
        if (selected)
            return (
                <Overlay
                    title={`Patch #${selected.patchNumber} details`}
                    onDismiss={() => setSelectedPatchId("")}
                >
                    <div className="p-5">{details}</div>
                </Overlay>
            );

        return null;
    }

    return (
        <section className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0 rounded-lg border border-border bg-card">
                <DeliveryFilters
                    rows={rows}
                    counts={counts}
                    filter={filter}
                    setFilter={setFilter}
                    query={query}
                    setQuery={setQuery}
                />
                {orderedFiltered.length ? (
                    <DeliveryTable
                        orderedFiltered={orderedFiltered}
                        selectedPatchId={selectedPatchId}
                        setSelectedPatchId={setSelectedPatchId}
                    />
                ) : (
                    <p className="p-6 text-sm text-muted-foreground">
                        {rows.length
                            ? "No patch matches this filter."
                            : "Publish a patch and its device reports will appear here."}
                    </p>
                )}
            </div>

            {renderDetails()}
        </section>
    );
}
