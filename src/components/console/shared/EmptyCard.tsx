import type { EmptyCardProps } from "@/types/console/shared/EmptyCard";

export function EmptyCard({ title, children }: EmptyCardProps) {
    return (
        <div className="rounded-lg border border-border bg-card p-5">
            <p className="text-sm font-semibold">{title}</p>
            {children ? (
                <div className="mt-1 text-sm leading-6 text-muted-foreground">{children}</div>
            ) : null}
        </div>
    );
}
