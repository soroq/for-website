import { loadIndex } from "@/network-calls/docs";
import { useQuery } from "@tanstack/react-query";

export function useSearchIndex() {
    const result = useQuery({
        queryKey: ["docs", "search"],
        queryFn: ({ signal }) => loadIndex(signal),
        staleTime: Infinity,
    });

    return { index: result.data ?? null, failed: result.isError };
}
