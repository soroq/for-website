import { EntryPage } from "@/components/shared/entry";
import { siteLinks } from "@/lib/config/links";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
    return (
        <EntryPage>
            <p className="mb-3 font-mono text-sm text-brand">404</p>
            <h1>Page not found</h1>
            <p className="lead">
                This link may be out of date. Try searching the docs or return to the homepage.
            </p>
            <a
                href={siteLinks.docs}
                className="ink-button focus-ring mt-7"
            >
                Browse the docs <ArrowRight size={17} />
            </a>
            <p className="entry-help">
                <a
                    className="focus-ring"
                    href={siteLinks.home}
                >
                    Back to Soroq
                </a>
            </p>
        </EntryPage>
    );
}
