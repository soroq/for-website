import { type AppDigest, type AppSummary } from "@/types/console/shell";

export type AppGridProps = {
    shown: AppSummary[];
    digests: Map<string, AppDigest>;
    onSelectApp: (appId: string) => void;
};
