import { Breadcrumb } from "@/components/docs/guide/Breadcrumb";
import { DocsShell } from "@/components/docs/guide/DocsShell";
import { PrevNext } from "@/components/docs/guide/PrevNext";
import { SectionView } from "@/components/docs/guide/SectionView";
import { anchorFor } from "@/components/docs/helpers/registry";
import { READING } from "@/constants/docs/guide";
import { type DocPage } from "@/types/docs";
import { ArrowRight } from "lucide-react";

export function DocsLayout({ page }: { page: DocPage }) {
    const toc = page.sections
        .filter((s) => !s.platform)
        .map((s) => ({ heading: s.heading, anchor: s.anchor || anchorFor(s.heading) }));

    return (
        <DocsShell
            activeSlug={page.slug}
            lockPlatform={page.platform}
            toc={toc}
        >
            <article className={READING}>
                <Breadcrumb page={page} />
                <h1 className="mt-4">{page.title}</h1>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{page.summary}</p>

                {page.sections.map((section) => (
                    <SectionView
                        key={section.anchor || section.heading}
                        section={section}
                    />
                ))}

                {page.related && page.related.length > 0 ? (
                    <div className="mt-12 border-t border-primary/10 pt-6">
                        <p className="text-xs font-medium text-muted-foreground">Related</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {page.related.map((r) => (
                                <a
                                    key={r.slug}
                                    href={`/${r.slug}`}
                                    className="site-link focus-ring mr-4 py-1"
                                >
                                    <ArrowRight className="size-3 text-coral" />
                                    {r.label}
                                </a>
                            ))}
                        </div>
                    </div>
                ) : null}

                <PrevNext slug={page.slug} />
            </article>
        </DocsShell>
    );
}
