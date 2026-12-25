import type { FactProps } from "@/types/console/releases/Fact";

export function Fact({ label, value, sub }: FactProps) {
    return (
        <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-xl font-semibold tabular-nums tracking-tight">{value}</dd>
            {sub ? <dd className="text-xs text-muted-foreground">{sub}</dd> : null}
        </div>
    );
}
