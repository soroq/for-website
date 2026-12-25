import { type OperatorTab } from "@/types/console";
import { type AppHealth, type AppSummary } from "@/types/console/shell";

export type ConsoleSidebarProps = {
    apps: AppSummary[];
    appHealth: Record<string, AppHealth>;
    selectedAppId: string;
    operatorTab: OperatorTab;
    operatorEmail: string;
    signedIn: boolean;
    configReady: boolean;
    onGoHome: () => void;
    onSelectApp: (appId: string) => void;
    onSelectTab: (tab: OperatorTab) => void;
    onSignIn: () => void;
    onSignOut: () => void;
};
