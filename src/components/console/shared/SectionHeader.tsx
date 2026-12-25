import type { SectionHeaderProps } from "@/types/console/shared/SectionHeader";

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
                <h2 className="text-base font-semibold">{title}</h2>
                {description ? (
                    <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                ) : null}
            </div>
            {action ? <div className="shrink-0">{action}</div> : null}
        </div>
    );
}
