import type { AppNavItem } from "@/components/console/shell/AppNavItem";
import { type OperatorTab } from "@/types/console";
import { type AppSummary } from "@/types/console/shell";
import type { ComponentProps, Dispatch, SetStateAction } from "react";

export type NavigationProps = {
    selectTab: (tab: OperatorTab) => void;
    homeActive: boolean;
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
    onGoHome: () => void;
    apps: AppSummary[];
    active: AppSummary[];
    itemProps: (app: AppSummary) => ComponentProps<typeof AppNavItem>;
    inactive: AppSummary[];
    inactiveOpen: boolean;
    setShowInactive: Dispatch<SetStateAction<boolean>>;
    operatorTab: OperatorTab;
};
