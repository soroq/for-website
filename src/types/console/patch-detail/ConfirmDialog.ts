import type { RollbackGuard } from "@/types/console/rollback";
import type { Dispatch, SetStateAction } from "react";

export type ConfirmDialogProps = {
    submit: () => Promise<void>;
    guard: RollbackGuard;
    setDialogOpen: Dispatch<SetStateAction<boolean>>;
    appName: string;
};
