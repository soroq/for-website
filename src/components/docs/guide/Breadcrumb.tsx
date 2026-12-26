import { siteLinks } from "@/lib/config/links";
import { type DocPage } from "@/types/docs";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ page }: { page: DocPage }) {
    return (
        <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
        >
            <a
                href={siteLinks.docs}
                className="focus-ring rounded hover:text-foreground"
            >
                Docs
            </a>
            <ChevronRight className="size-3" />
            <span>{page.group}</span>
            <ChevronRight className="size-3" />
            <span className="text-foreground">{page.title}</span>
        </nav>
    );
}
