import type { ReadingPaneProps } from "@/types/docs/guide/ReadingPane";

export function ReadingPane({ navigation, children, toc, activeAnchor }: ReadingPaneProps) {
    return (
        <div className="manual-width flex gap-8">
            <aside
                aria-label="Documentation navigation"
                className="guide-rail hidden w-56 lg:block"
            >
                {navigation}
            </aside>

            <div className="flex min-w-0 flex-1 gap-8">
                <main
                    id="article"
                    tabIndex={-1}
                    className="min-w-0 flex-1 pb-14 pt-8 lg:pt-10"
                >
                    {children}
                </main>
                {toc && toc.length > 0 ? (
                    <aside
                        aria-label="On this page"
                        className="guide-rail hidden w-52 xl:block"
                    >
                        <p className="text-xs font-medium text-muted-foreground">On this page</p>
                        <ul className="mt-3 space-y-1 border-l border-primary/10 text-sm">
                            {toc.map((item) => (
                                <li key={item.anchor}>
                                    <a
                                        href={`#${item.anchor}`}
                                        aria-current={
                                            activeAnchor === item.anchor ? "location" : undefined
                                        }
                                        className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${
                                            activeAnchor === item.anchor
                                                ? "border-l-coral font-semibold text-foreground"
                                                : "border-l-transparent text-muted-foreground hover:text-foreground"
                                        }`}
                                    >
                                        {item.heading}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </aside>
                ) : null}
            </div>
        </div>
    );
}
