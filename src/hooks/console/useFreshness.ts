import { STALE_AFTER_MS } from "@/constants/console";
import { useEffect, useState } from "react";

export function useFreshness(loading: boolean, receivedAt?: string) {
    const [expired, setExpired] = useState<string>();
    useEffect(() => {
        if (!receivedAt) return;

        const timer = setTimeout(
            () => setExpired(receivedAt),
            Math.max(0, Date.parse(receivedAt) + STALE_AFTER_MS - Date.now()),
        );

        return () => clearTimeout(timer);
    }, [receivedAt]);
    const stale = !!receivedAt && !loading && receivedAt === expired;
    let statusText = "";
    if (loading) statusText = "Refreshing…";
    else if (stale) statusText = "May be out of date. Refresh";
    else if (receivedAt)
        statusText = `Updated ${new Date(receivedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

    return { stale, statusText };
}
