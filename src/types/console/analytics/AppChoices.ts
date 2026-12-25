import type { AnalyticsAppOption } from "@/types/console/analytics";

export type AppChoicesProps = { apps: AnalyticsAppOption[]; onSelectApp: (appId: string) => void };
