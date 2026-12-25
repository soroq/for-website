import { Overlay } from "@/components/shared/overlay";
import { Button } from "@/components/ui/button";
import type { ConfirmDialogProps } from "@/types/console/patch-detail/ConfirmDialog";

export function ConfirmDialog({ guard, submit, setDialogOpen, appName }: ConfirmDialogProps) {
    if (!guard.patch) return null;

    return (
        <Overlay
            title={`Roll back patch #${guard.patch.number}?`}
            onDismiss={() => setDialogOpen(false)}
        >
            <div className="p-5">
                <h2 className="text-lg font-semibold">Roll back patch #{guard.patch.number}?</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Every device on {appName} stops receiving{" "}
                    <span className="break-all font-mono text-foreground">{guard.patch.id}</span>{" "}
                    and returns to the previous version on its next launch. This cannot be undone
                    from the console.
                </p>
                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        className="h-9 border-border bg-card px-4 text-foreground hover:bg-secondary"
                        onClick={() => setDialogOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        className="h-9 bg-[#c0392b] px-5 text-white hover:bg-[#a53125]"
                        disabled={!guard.armed}
                        onClick={() => void submit()}
                    >
                        Roll back patch #{guard.patch.number}
                    </Button>
                </div>
            </div>
        </Overlay>
    );
}
