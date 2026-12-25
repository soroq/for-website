import type { ThProps } from "@/types/console/shared/Th";

export function Th({ children, align = "left" }: ThProps) {
    return (
        <th
            className={`px-4 py-2.5 text-xs font-medium text-muted-foreground ${align === "right" ? "text-right" : ""}`}
        >
            {children ?? <span className="sr-only">Actions</span>}
        </th>
    );
}
