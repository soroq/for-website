"use client";

import { readStoredPlatform } from "@/components/docs/guide/helpers/readStoredPlatform";
import type { DocsReaderProps } from "@/types/docs/guide/DocsReader";
import { SearchPalette } from "@/components/docs/guide/SearchPalette";
import { Overlay } from "@/components/shared/overlay";
import { STORE_KEY } from "@/constants/docs/guide";
import { PlatformContext } from "@/context/docs";
import { siteLinks } from "@/lib/config/links";
import { type Platform } from "@/types/docs";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { DocsHeader } from "./DocsHeader";
import { ReadingPane } from "./ReadingPane";

function subscribe(listener: () => void) {
    window.addEventListener("storage", listener);

    return () => window.removeEventListener("storage", listener);
}

export function DocsReader({ navigation, lockPlatform, toc, children }: DocsReaderProps) {
    const stored = useSyncExternalStore(subscribe, readStoredPlatform, () => "android" as const);
    const [selected, setPlatformState] = useState<Platform>();
    const platform = lockPlatform ?? selected ?? stored;
    const [drawer, setDrawer] = useState(false);
    const [search, setSearch] = useState(false);
    const [activeAnchor, setActiveAnchor] = useState<string | undefined>(toc?.[0]?.anchor);

    const setPlatform = (p: Platform) => {
        if (lockPlatform) return;
        setPlatformState(p);

        try {
            window.localStorage.setItem(STORE_KEY, p);
        } catch {
            /* ignore */
        }
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setDrawer(false);
                setSearch(true);
            }
        };

        window.addEventListener("keydown", onKey);

        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => {
        if (!toc || toc.length === 0) return;

        const obs = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visible[0]) setActiveAnchor(visible[0].target.id);
            },
            { rootMargin: "-84px 0px -70% 0px" },
        );

        for (const item of toc) {
            const el = document.getElementById(item.anchor);
            if (el) obs.observe(el);
        }

        return () => obs.disconnect();
    }, [toc]);

    return (
        <PlatformContext.Provider value={{ platform, setPlatform, locked: !!lockPlatform }}>
            <div className="manual min-h-screen bg-background text-foreground">
                <a
                    className="skip-doc"
                    href="#article"
                >
                    Skip to content
                </a>
                <DocsHeader
                    setDrawer={setDrawer}
                    setSearch={setSearch}
                />

                <ReadingPane
                    navigation={navigation}

                    toc={toc}
                    activeAnchor={activeAnchor}
                >
                    {children}
                </ReadingPane>

                {drawer && (
                    <Overlay
                        drawer
                        title="Documentation"
                        onDismiss={() => setDrawer(false)}
                    >
                        {navigation}
                        <a
                            href={siteLinks.console}
                            className="site-link focus-ring mt-5 px-3"
                        >
                            Console <ArrowUpRight />
                        </a>
                    </Overlay>
                )}
                {search && <SearchPalette onClose={() => setSearch(false)} />}
            </div>
        </PlatformContext.Provider>
    );
}
