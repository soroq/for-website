import { prevNext } from "@/components/docs/helpers/registry";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PrevNext({ slug }: { slug: string }) {
    const { prev, next } = prevNext(slug);
    if (!prev && !next) return null;

    return (
        <div className="mt-14 grid gap-3 border-t border-primary/10 pt-8 sm:grid-cols-2">
            {prev ? (
                <a
                    href={`/${prev.slug}`}
                    className="focus-ring group flex flex-col rounded-xl border border-primary/10 bg-card px-4 py-3 transition-colors hover:bg-secondary/50"
                >
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ArrowLeft className="size-3" /> Previous
                    </span>
                    <span className="mt-1 font-semibold text-foreground">{prev.title}</span>
                </a>
            ) : (
                <span />
            )}
            {next ? (
                <a
                    href={`/${next.slug}`}
                    className="focus-ring group flex flex-col rounded-xl border border-primary/10 bg-card px-4 py-3 text-right transition-colors hover:bg-secondary/50"
                >
                    <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                        Next <ArrowRight className="size-3" />
                    </span>
                    <span className="mt-1 font-semibold text-foreground">{next.title}</span>
                </a>
            ) : (
                <span />
            )}
        </div>
    );
}
