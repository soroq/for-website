import { Wordmark } from "@/components/shared/brand/marks/Wordmark";
import { siteLinks } from "@/lib/config/links";
import { type Area } from "@/types/shared/brand";

export function Brand({ area }: { area?: Area }) {
    const href = area && { Docs: siteLinks.docs, Console: siteLinks.console, CLI: undefined }[area];

    return (
        <div className="product-brand">
            <a
                href={siteLinks.home}
                className="focus-ring"
                aria-label="Soroq home"
            >
                <Wordmark />
            </a>
            {area &&
                (href ? (
                    <a
                        className="focus-ring"
                        href={href}
                    >
                        {area}
                    </a>
                ) : (
                    <span>{area}</span>
                ))}
        </div>
    );
}
