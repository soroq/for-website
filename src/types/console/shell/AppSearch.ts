import { type AppSummary } from "@/types/console/shell";

export type AppSearchProps = {
    loading: boolean;
    apps: AppSummary[];
    failingApps: number;
    isAdmin: boolean;
    search: string;
    onSearch: (value: string) => void;
};
