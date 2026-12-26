import { type Filter } from "@/types/console/analytics";
import type { DeliveryFiltersProps } from "@/types/console/analytics/DeliveryFilters";
import { Search } from "lucide-react";

export function DeliveryFilters({
    rows,
    counts,
    filter,
    setFilter,
    query,
    setQuery,
}: DeliveryFiltersProps) {
    return (
        <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
            <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Filter patches"
            >
                {(
                    [
                        ["all", "All", rows.length],
                        ["failing", "Failing", counts.failing],
                        ["silent", "No reports", counts.silent],
                        ["rolledBack", "Rolled back", counts.rolledBack],
                    ] as Array<[Filter, string, number]>
                ).map(([key, label, n]) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={filter === key}
                        onClick={() => setFilter(key)}
                        className={`focus-ring rounded-full border px-3 py-1 text-xs transition-colors ${
                            filter === key
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card text-secondary-foreground hover:border-input"
                        } ${key === "failing" && n && filter !== key ? "border-[#c0392b]/40 text-destructive" : ""}`}
                    >
                        {label} <span className="tabular-nums opacity-70">{n}</span>
                    </button>
                ))}
            </div>
            <label className="relative block md:w-64">
                <span className="sr-only">Search patches</span>
                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search release, patch id or #"
                    className="focus-ring h-8 w-full rounded-md border border-border pl-8 pr-3 text-sm outline-none placeholder:text-muted-foreground"
                />
            </label>
        </div>
    );
}
