import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { Button } from "@/components/ui/button";
import type { ConfirmationProps } from "@/types/console/patch-detail/Confirmation";
import { Loader2, RotateCcw } from "lucide-react";

export function Confirmation({
    confirmation,
    setConfirmation,
    patchId,
    chosen,
    guard,
    rollbackState,
    setDialogOpen,
}: ConfirmationProps) {
    return (
        <div className="mt-4 grid max-w-2xl gap-3">
            <label className="grid gap-1 text-xs text-muted-foreground">
                Confirm
                <input
                    value={confirmation}
                    onChange={(event) => setConfirmation(event.target.value)}
                    placeholder={patchId ? `Type ${patchId}` : "Choose a patch first"}
                    disabled={!patchId || Boolean(chosen?.patch.rolledBack)}
                    spellCheck={false}
                    autoComplete="off"
                    className="focus-ring h-10 min-w-0 w-full rounded-md border border-border bg-card px-3 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:bg-muted"
                />
            </label>
            {guard.reason && patchId ? (
                <p
                    className={`text-sm ${guard.tone === "error" ? "text-destructive" : "text-muted-foreground"}`}
                >
                    {guard.reason}
                </p>
            ) : null}
            {rollbackState.error ? (
                <StateNotice
                    tone="error"
                    message={`Rollback failed: ${rollbackState.error}`}
                />
            ) : null}
            <div>
                <Button
                    type="button"
                    className="h-9 bg-[#c0392b] px-5 text-white hover:bg-[#a53125] disabled:bg-secondary disabled:text-muted-foreground"
                    disabled={!guard.armed}
                    onClick={() => setDialogOpen(true)}
                >
                    {rollbackState.status === "loading" ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <RotateCcw className="size-4" />
                    )}
                    Roll back
                </Button>
            </div>
        </div>
    );
}
