import { CopyButton } from "@/components/shared/commands/CopyButton";
import { Button } from "@/components/ui/button";
import type { RollbackActionProps } from "@/types/console/analytics/RollbackAction";
import { RotateCcw } from "lucide-react";

export function RollbackAction({ rollbackCommand, onOpenRollback, row }: RollbackActionProps) {
    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2 border-t border-border pt-4">
            <p className="text-sm font-semibold">Withdraw this patch</p>
            <p className="text-xs leading-5 text-muted-foreground">
                Every device returns to its previous good code on its next launch.
            </p>
            <div className="flex items-center gap-2">
                <code
                    className="min-w-0 flex-1 rounded bg-muted px-2 py-1.5 text-xs leading-5 [overflow-wrap:anywhere]"
                    title={rollbackCommand}
                >
                    {rollbackCommand}
                </code>
                <CopyButton
                    value={rollbackCommand}
                    label="Copy rollback command"
                />
            </div>
            <Button
                type="button"
                className="h-9 justify-center border border-input bg-card text-foreground shadow-none hover:bg-muted"
                onClick={() => onOpenRollback(row.patchId)}
            >
                <RotateCcw className="size-4" />
                Roll back in console
            </Button>
        </div>
    );
}
