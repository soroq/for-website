import { parseRoute, routeToSearch, sameRoute } from "@/components/console/helpers/route";
import { type ConsoleRoute } from "@/types/console/route";
import { useCallback, useEffect, useState } from "react";

export function useConsoleRoute() {
    const [route, setRoute] = useState<ConsoleRoute>(() =>
        parseRoute(typeof window === "undefined" ? "" : window.location.search),
    );

    useEffect(() => {
        const onPop = () => setRoute(parseRoute(window.location.search));
        window.addEventListener("popstate", onPop);

        return () => window.removeEventListener("popstate", onPop);
    }, []);

    const navigate = useCallback((next: ConsoleRoute, options: { replace?: boolean } = {}) => {
        const url = `${window.location.pathname}${routeToSearch(next, window.location.search)}`;
        if (options.replace) window.history.replaceState(null, "", url);
        else if (url !== `${window.location.pathname}${window.location.search}`)
            window.history.pushState(null, "", url);
        setRoute((prev) => (sameRoute(prev, next) ? prev : next));
    }, []);

    return { route, navigate };
}
