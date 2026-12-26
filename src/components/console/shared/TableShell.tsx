import type { TableShellProps } from "@/types/console/shared/TableShell";

export function TableShell({ label, children, compact, minWidth = 720 }: TableShellProps) {
    const table = (
        <div
            role="region"
            aria-label={label}
            tabIndex={0}
            className="focus-ring overflow-x-auto rounded-lg border border-border bg-card"
        >
            <table
                className="w-full text-left text-sm"
                style={{ minWidth }}
            >
                {children}
            </table>
        </div>
    );

    if (!compact) return table;

    return (
        <div className="workspace-records">
            {compact}
            {table}
        </div>
    );
}
