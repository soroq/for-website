import { type ApiState, type JsonRecord, type OperatorTab } from "@/types/console";
import { type AnalyticsView, type PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";
import { type ComponentType } from "react";

export type AppHealth = Health | "loading" | "unknown";

export type AppSummary = {
    id: string;
    name: string;
    platforms: string[];
    owner: string;
    analytics?: ApiState<JsonRecord>;
    view?: AnalyticsView;
    /** No phone opened it in the last 7 days and it has no patches: listed apart, collapsed. */
    inactive?: boolean;
};

export type AppDigest = {
    health: AppHealth;
    verdict: string;
    successRate: number | null;
    booted: number;
    failed: number;
    patches: number;
    releases: number;
    rolledBack: number;
    failing: PatchDeliveryRow[];
    pulse: PatchDeliveryRow[];
};

export type NavItem = {
    key: OperatorTab;
    label: string;
    icon: ComponentType<{ className?: string }>;
};

export type Crumb = { label: string; onClick?: () => void; mono?: boolean };
