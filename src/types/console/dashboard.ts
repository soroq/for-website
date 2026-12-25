import type { useDashboard } from "@/hooks/console/useDashboard";

export type Dashboard = ReturnType<typeof useDashboard>;

export type DashboardProps = { dashboard: Dashboard };
