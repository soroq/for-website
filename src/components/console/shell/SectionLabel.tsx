import { type ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
    return (
        <p className="px-2.5 pb-1.5 pt-5 text-xs font-medium text-muted-foreground">{children}</p>
    );
}
