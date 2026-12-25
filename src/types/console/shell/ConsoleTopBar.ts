import { type ApiState, type JsonRecord } from "@/types/console";
import { type Crumb } from "@/types/console/shell";

export type ConsoleTopBarProps = {
    crumbs: Crumb[];
    apiState: ApiState<JsonRecord>["status"];
    statusText: string;
    statusStale: boolean;
    canRefresh: boolean;
    refreshing: boolean;
    onRefresh: () => void;
};
