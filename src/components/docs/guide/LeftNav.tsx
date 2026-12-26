import { navModel } from "@/components/docs/helpers/registry";
import { siteLinks } from "@/lib/config/links";
import { BookOpen } from "lucide-react";

export function LeftNav({ activeSlug }: { activeSlug: string }) {
    const groups = navModel();

    return (
        <nav
            aria-label="Docs"
            className="space-y-6 text-sm"
        >
            <a
                href={siteLinks.docs}

                aria-current={activeSlug === "" ? "page" : undefined}
                className={`focus-ring flex items-center gap-2 rounded-md px-3 py-1.5 font-semibold transition-colors ${
                    activeSlug === ""
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground"
                }`}
            >
                <BookOpen className="size-4 text-coral" />
                Overview
            </a>
            {groups.map((g) => (
                <div key={g.group}>
                    <p className="px-3 text-xs font-medium text-muted-foreground">{g.group}</p>
                    <ul className="mt-2 space-y-0.5">
                        {g.pages.map((p) => {
                            const active = p.slug === activeSlug;

                            return (
                                <li key={p.slug}>
                                    <a
                                        href={`/${p.slug}`}

                                        aria-current={active ? "page" : undefined}
                                        className={`focus-ring flex items-center gap-2 rounded-md px-3 py-1.5 transition-colors ${
                                            active
                                                ? "bg-accent font-semibold text-accent-foreground"
                                                : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                                        }`}
                                    >
                                        {p.title}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </nav>
    );
}
