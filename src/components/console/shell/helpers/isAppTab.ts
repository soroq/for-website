import { APP_TABS } from "@/constants/console/shell";
import { type OperatorTab } from "@/types/console";

export function isAppTab(tab: OperatorTab) {
    return APP_TABS.has(tab);
}
