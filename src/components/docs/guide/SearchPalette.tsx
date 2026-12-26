import { searchIndex } from "@/components/docs/helpers/search";
import { Overlay } from "@/components/shared/overlay";
import { useSearchIndex } from "@/hooks/docs/useSearchIndex";
import { type SearchHit } from "@/types/docs/search";
import { CornerDownLeft, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export function SearchPalette({ onClose }: { onClose: () => void }) {
    const { index, failed } = useSearchIndex();
    const [q, setQ] = useState("");
    const [cursor, setCursor] = useState(0);
    const hits: SearchHit[] = useMemo(() => (index ? searchIndex(index, q) : []), [index, q]);
    const list = useRef<HTMLUListElement>(null);
    useEffect(() => {
        list.current?.children[cursor]?.scrollIntoView({ block: "nearest" });
    }, [cursor, q]);

    function go(hit: SearchHit) {
        onClose();
        window.location.assign(new URL(`/${hit.slug}#${hit.anchor}`, window.location.origin).href);
    }

    return (
        <Overlay
            title="Search documentation"
            onDismiss={onClose}
        >
            <div className="flex items-center gap-3 border-b border-border px-4">
                <Search className="size-4 text-muted-foreground" />
                <input
                    data-initial-focus
                    aria-label="Search the docs"
                    role="combobox"
                    aria-expanded={hits.length > 0}
                    aria-controls="results"
                    aria-activedescendant={hits[cursor] ? "result-" + cursor : undefined}
                    autoComplete="off"
                    value={q}
                    onChange={(e) => {
                        setQ(e.target.value);
                        setCursor(0);
                    }}
                    onKeyDown={(e) => {
                        if (e.nativeEvent.isComposing || !hits.length) return;
                        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                            e.preventDefault();
                            setCursor(
                                (c) =>
                                    (c + (e.key === "ArrowDown" ? 1 : -1) + hits.length) %
                                    hits.length,
                            );
                        } else if (e.key === "Enter" && hits[cursor]) go(hits[cursor]);
                    }}
                    placeholder="Search the docs..."
                    className="w-full min-w-0 bg-transparent py-4 text-base outline-none placeholder:text-muted-foreground"
                />
                <button
                    className="focus-ring rounded-md p-2 text-muted-foreground hover:bg-muted"
                    type="button"
                    onClick={onClose}
                    aria-label="Close search"
                >
                    <X size={18} />
                </button>
            </div>
            <ul
                ref={list}
                id="results"
                role="listbox"
                aria-label="Search results"
                className="max-h-[52vh] overflow-y-auto p-2 empty:hidden"
            >
                {hits.map((hit, i) => (
                    <li
                        key={hit.slug + "#" + hit.anchor}
                        id={"result-" + i}
                        role="option"
                        aria-selected={cursor === i}
                        onPointerMove={(e) => {
                            if (e.pointerType === "mouse") setCursor(i);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") go(hit);
                        }}
                        onClick={() => go(hit)}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left aria-selected:bg-accent"
                    >
                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium">{hit.heading}</span>
                            <span className="block text-xs text-muted-foreground">{hit.title}</span>
                        </span>
                        {i === cursor && <CornerDownLeft className="size-4 text-brand" />}
                    </li>
                ))}
            </ul>
            {!hits.length && (
                <p
                    role="status"
                    className="px-5 py-4 text-sm text-muted-foreground"
                >
                    {searchStatus(failed, !!index, q)}
                </p>
            )}
        </Overlay>
    );
}

function searchStatus(failed: boolean, ready: boolean, query: string) {
    if (failed) return "Search is unavailable. Reopen search to try again.";
    if (!ready) return "Loading guides…";
    if (query.trim()) return "No results. Try a command or a platform name.";

    return "Search for a command, platform, or topic.";
}
