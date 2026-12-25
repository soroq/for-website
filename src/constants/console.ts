import { type OperatorTab } from "@/types/console";

export const SECTION_LABELS: Record<OperatorTab, string> = {
    overview: "Overview",
    analytics: "Device health",
    releases: "Releases",
    patches: "Patches",
    health: "Patch",
    rollback: "Roll back",
    ownership: "Access",
    developer: "CLI setup",
    billing: "Plan",
    trust: "Security",
};

export const STALE_AFTER_MS = 2 * 60 * 1000;
