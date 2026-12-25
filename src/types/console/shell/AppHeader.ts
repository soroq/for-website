import { type AppDigest, type AppSummary } from "@/types/console/shell";
import { type ReactNode } from "react";

export type AppHeaderProps = {
    app: AppSummary;
    digest: AppDigest;
    section?: string;
    actions?: ReactNode;
};
