import type { AppGridProps } from "./AppGrid";
import { type AppSummary } from "@/types/console/shell";

export type AppsHomeProps = Pick<AppGridProps, "digests" | "onSelectApp"> & {
    apps: AppSummary[];
    loading: boolean;
    search: string;
    onSearch: (value: string) => void;

    isAdmin: boolean;
};
