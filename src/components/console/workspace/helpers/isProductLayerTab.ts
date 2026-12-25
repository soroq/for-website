import { pages } from "@/constants/console/workspace";
import { type OperatorTab } from "@/types/console";

export function isProductLayerTab(tab: OperatorTab): tab is keyof typeof pages {
    return Object.hasOwn(pages, tab);
}
