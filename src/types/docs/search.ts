export type SearchEntry = {
    slug: string;
    title: string;
    group: string;
    platform?: "android" | "ios";
    heading: string;
    anchor: string;
    text: string;
};

export type SearchHit = SearchEntry & { score: number };
