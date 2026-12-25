import { type AppSummary } from "@/types/console/shell";
import type { Dispatch, SetStateAction } from "react";

export type InactiveAppsProps = {
    showInactive: boolean;
    setShowInactive: Dispatch<SetStateAction<boolean>>;
    inactive: AppSummary[];
    onSelectApp: (appId: string) => void;
};
