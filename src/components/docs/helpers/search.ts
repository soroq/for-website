import { type SearchEntry, type SearchHit } from "@/types/docs/search";

export function scoreEntry(entry: SearchEntry, q: string): number {
    const needle = q.trim().toLowerCase();
    if (!needle) return 0;
    const title = entry.title.toLowerCase();
    const heading = entry.heading.toLowerCase();
    const hay = `${title} ${heading} ${entry.text}`.toLowerCase();

    let score = 0;
    if (title.includes(needle)) score += 120;
    if (heading.includes(needle)) score += 80;
    if (hay.includes(needle)) score += 40;

    const tokens = needle.split(/\s+/).filter(Boolean);

    for (const t of tokens) {
        if (title.includes(t)) score += 24;
        else if (heading.includes(t)) score += 16;
        else if (hay.includes(t)) score += 8;
        else if (subsequence(hay, t)) score += 3;
        else return 0; // every token must appear somehow
    }

    return score;
}

export function subsequence(hay: string, needle: string): boolean {
    let i = 0;

    for (const ch of hay) {
        if (ch === needle[i]) i++;
        if (i === needle.length) return true;
    }

    return needle.length === 0;
}

export function searchIndex(index: SearchEntry[], query: string, limit = 8): SearchHit[] {
    const destinations = new Set<string>();

    return index
        .map((entry) => ({ ...entry, score: scoreEntry(entry, query) }))
        .filter((h) => h.score > 0)
        .sort((a, b) => b.score - a.score)

        .filter(({ slug, anchor }) => {
            const href = slug + "#" + anchor;
            if (destinations.has(href)) return false;
            destinations.add(href);

            return true;
        })
        .slice(0, limit);
}
