import type { ApiState, JsonRecord } from "@/types/console";
import type { AnalyticsAppOption } from "@/types/console/analytics";

export type AnalyticsHeadingProps = {
    selectedAppId: string;
    onSelectApp: (appId: string) => void;
    apps: AnalyticsAppOption[];
    onRefresh: () => void;
    canLoad: boolean;
    loading: boolean;
    state: ApiState<JsonRecord>;
};
