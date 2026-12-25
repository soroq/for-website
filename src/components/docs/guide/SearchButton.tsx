import { Search } from "lucide-react";

export function SearchButton({ onOpen }: { onOpen: () => void }) {
    return (
        <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+k Control+k"
            className="focus-ring inline-flex items-center gap-2 rounded-lg border border-primary/12 bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60"
        >
            <Search className="size-3.5" />
            <span className="sr-only sm:not-sr-only">
                Search<span className="sr-only"> the docs</span>
            </span>
            <kbd
                aria-hidden="true"
                className="hidden rounded border border-primary/15 px-1.5 font-mono text-[0.6rem] sm:inline"
            >
                ⌘K
            </kbd>
        </button>
    );
}
