import { type ReactNode } from "react";

export type TableShellProps = {
    label: string;
    children: ReactNode;
    compact?: ReactNode;
    minWidth?: number;
};
