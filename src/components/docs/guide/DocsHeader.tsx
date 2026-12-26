import { SearchButton } from "@/components/docs/guide/SearchButton";
import { Brand } from "@/components/shared/brand";
import { ThemeToggle } from "@/components/shared/theme";
import { siteLinks } from "@/lib/config/links";
import { PRODUCT } from "@/lib/config/product";
import type { DocsHeaderProps } from "@/types/docs/guide/DocsHeader";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";

export function DocsHeader({ setDrawer, setSearch }: DocsHeaderProps) {
    return (
        <header className="docs-header">
            <div className="manual-width">
                <button
                    type="button"
                    onClick={() => setDrawer(true)}
                    className="focus-ring -ml-2 rounded-md p-2 lg:hidden"
                    aria-haspopup="dialog"
                    aria-label="Open navigation"
                >
                    <Menu size={20} />
                </button>
                <Brand area="Docs" />
                <Link
                    prefetch={false}
                    href="/product-status"
                    className="focus-ring hidden rounded text-sm text-muted-foreground md:inline"
                >
                    {PRODUCT.cliVersion}
                </Link>
                <div className="docs-tools">
                    <SearchButton onOpen={() => setSearch(true)} />
                    <ThemeToggle />
                    <a
                        href={siteLinks.console}
                        className="site-link focus-ring"
                    >
                        Console <ArrowUpRight />
                    </a>
                </div>
            </div>
        </header>
    );
}
