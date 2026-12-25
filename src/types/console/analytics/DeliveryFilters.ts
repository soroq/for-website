import { type Filter, type PatchDeliveryRow } from "@/types/console/analytics";
import { type Health } from "@/types/console/health";
import type { Dispatch, SetStateAction } from "react";

export type DeliveryFiltersProps = {
    rows: PatchDeliveryRow[];
    counts: Record<Health, number>;
    filter: Filter;
    setFilter: Dispatch<SetStateAction<Filter>>;
    query: string;
    setQuery: Dispatch<SetStateAction<string>>;
};
