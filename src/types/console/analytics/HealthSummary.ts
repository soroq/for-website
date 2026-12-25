import { type AnalyticsView, type Filter, type PatchDeliveryRow } from "@/types/console/analytics";
import type { Dispatch, SetStateAction } from "react";

export type HealthSummaryProps = {
    verdict: { tone: "failing" | "healthy" | "silent"; text: string };
    setFilter: Dispatch<SetStateAction<Filter>>;
    setSelectedPatchId: Dispatch<SetStateAction<string>>;
    failingLive: PatchDeliveryRow[];
    overall: number | null;
    view: AnalyticsView;
};
