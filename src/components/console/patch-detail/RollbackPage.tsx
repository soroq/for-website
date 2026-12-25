import { rollbackGuard } from "@/components/console/helpers/rollback";
import type { RollbackPageProps } from "@/types/console/patch-detail/RollbackPage";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Confirmation } from "./Confirmation";
import { ConfirmDialog } from "./ConfirmDialog";
import { PatchPicker } from "./PatchPicker";
import { SelectedPatch } from "./SelectedPatch";

export function RollbackPage({
    appId,
    appName,
    patchId,
    rows,
    health,
    healthFor,
    rollbackState,
    signedIn,
    onChoose,
    onRollback,
}: RollbackPageProps) {
    const [confirmation, setConfirmation] = useState("");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [done, setDone] = useState<{ patchId: string; number: number } | null>(null);

    const guard = rollbackGuard({
        appId,
        appName,
        target: patchId,
        confirmation,
        appPatches: rows.map((r) => r.patch),
        health: { status: health.status, patchId: healthFor },
        signedIn,
        submitting: rollbackState.status === "loading",
    });

    const chosen = rows.find((r) => r.patch.id === patchId) ?? null;

    const choices = rows
        .filter((r) => !r.patch.rolledBack)
        .sort(
            (a, b) =>
                Number(b.health === "failing") - Number(a.health === "failing") ||
                b.patch.createdAt - a.patch.createdAt,
        );

    async function submit() {
        setDialogOpen(false);
        if (!guard.armed || !guard.patch) return;
        const number = guard.patch.number;
        const id = guard.patch.id;

        if (await onRollback(id)) {
            setDone({ patchId: id, number });
            setConfirmation("");
        }
    }

    return (
        <div className="grid gap-4">
            {done ? (
                <div className="flex items-start gap-3 rounded-lg border border-signal/30 bg-signal/10 px-4 py-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-signal" />
                    <div>
                        <p className="text-sm font-semibold text-signal">
                            Patch #{done.number} is rolled back
                        </p>
                        <p className="mt-0.5 text-sm text-secondary-foreground">
                            Devices stop receiving it and return to the previous version on their
                            next launch.
                        </p>
                    </div>
                </div>
            ) : null}

            <section className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5">
                <h2 className="text-base font-semibold">Withdraw a patch from every device</h2>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Devices stop receiving it and return to the previous good version on their next
                    launch. This cannot be undone from the console. Pick the patch, check what
                    devices reported, then type its id to confirm.
                </p>

                <PatchPicker
                    patchId={patchId}
                    onChoose={onChoose}
                    choices={choices}
                    chosen={chosen}
                />

                {chosen ? <SelectedPatch chosen={chosen} /> : null}

                <Confirmation
                    confirmation={confirmation}
                    setConfirmation={setConfirmation}
                    patchId={patchId}
                    chosen={chosen}
                    guard={guard}
                    rollbackState={rollbackState}
                    setDialogOpen={setDialogOpen}
                />
            </section>

            {dialogOpen && guard.patch ? (
                <ConfirmDialog
                    submit={submit}
                    guard={guard}
                    setDialogOpen={setDialogOpen}
                    appName={appName}
                />
            ) : null}
        </div>
    );
}
