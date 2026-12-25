import { type ReactNode } from "react";

export function Code({ children }: { children: ReactNode }) {
    return (
        <code className="rounded bg-secondary px-1 py-px font-mono text-[0.78rem] text-foreground">
            {children}
        </code>
    );
}
