import { HEALTH } from "@/constants/console/health";
import { type OperatorTab } from "@/types/console";
import { type AppHealth, type NavItem } from "@/types/console/shell";
import {
    Activity,
    BarChart3,
    CircleGauge,
    LockKeyhole,
    Package,
    RadioTower,
    RotateCcw,
    ShieldCheck,
    TerminalSquare,
} from "lucide-react";

export const PULSE_LENGTH = 24;

export const APP_HEALTH_DOT: Record<AppHealth, string> = {
    failing: HEALTH.failing.dot,
    healthy: HEALTH.healthy.dot,
    silent: HEALTH.silent.dot,
    rolledBack: HEALTH.rolledBack.dot,
    loading: "bg-secondary animate-pulse",
    unknown: "bg-card border border-[#b8b8be]",
};

export const APP_HEALTH_TEXT: Record<AppHealth, string> = {
    failing: HEALTH.failing.text,
    healthy: "text-foreground",
    silent: "text-muted-foreground",
    rolledBack: "text-muted-foreground",
    loading: "text-muted-foreground",
    unknown: "text-muted-foreground",
};

export const APP_NAV: NavItem[] = [
    { key: "overview", label: "Overview", icon: CircleGauge },
    { key: "analytics", label: "Device health", icon: Activity },
    { key: "releases", label: "Releases", icon: Package },
    { key: "patches", label: "Patches", icon: RadioTower },
    { key: "rollback", label: "Roll back", icon: RotateCcw },
];

export const WORKSPACE_NAV: NavItem[] = [
    { key: "ownership", label: "Access", icon: LockKeyhole },
    { key: "developer", label: "CLI setup", icon: TerminalSquare },
    { key: "billing", label: "Plan", icon: BarChart3 },
    { key: "trust", label: "Security", icon: ShieldCheck },
];

export const APP_TABS = new Set<OperatorTab>([
    "overview",
    "analytics",
    "releases",
    "patches",
    "health",
    "rollback",
]);
