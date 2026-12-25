import type { SearchEntry } from "@/types/docs/search";
import { client } from "./client";

export async function loadIndex(signal: AbortSignal) {
    const { data, status } = await client.get<SearchEntry[]>("/search-index.json", { signal });
    if (status !== 200 || !Array.isArray(data) || !data.length)
        throw new Error("Search unavailable");

    return data;
}
