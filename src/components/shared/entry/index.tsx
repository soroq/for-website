import { Brand } from "@/components/shared/brand";
import { PatchStack } from "@/components/shared/stack";
import { ThemeToggle } from "@/components/shared/theme";
import { siteLinks } from "@/lib/config/links";
import { PRODUCT } from "@/lib/config/product";
import type { EntryPageProps } from "@/types/shared/entry/EntryPage";
import { ArrowUpRight } from "lucide-react";

export function EntryPage({ area, children }: EntryPageProps) {
    return (
        <div className="entry">
            <header>
                <div className="entry-width">
                    <Brand area={area} />
                    <ThemeToggle />
                    <a
                        href={siteLinks.docs}
                        className="site-link focus-ring"
                    >
                        Docs <ArrowUpRight />
                    </a>
                </div>
            </header>
            <main className="entry-width">
                <div className="entry-copy">{children}</div>
                <PatchStack />
            </main>
            <footer>
                <div className="entry-width">
                    <a
                        className="focus-ring"
                        href={siteLinks.home}
                    >
                        Soroq
                    </a>
                    <a
                        className="focus-ring"
                        href={siteLinks.guide("security-model")}
                    >
                        Security
                    </a>
                    <a
                        className="focus-ring"
                        href={siteLinks.guide("product-status")}
                    >
                        CLI {PRODUCT.cliVersion}
                    </a>
                </div>
            </footer>
        </div>
    );
}
