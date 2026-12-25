import { type OperatorTab } from "@/types/console";
import { type AppHealth, type AppSummary } from "@/types/console/shell";

export type AppNavItemProps = {
    app: AppSummary;
    selected: boolean;
    health: AppHealth;
    activeAppTab: OperatorTab;
    onSelectApp: (appId: string) => void;
    onSelectTab: (tab: OperatorTab) => void;
};
