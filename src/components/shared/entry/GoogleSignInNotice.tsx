import { siteLinks } from "@/lib/config/links";

export function GoogleSignInNotice() {
    return (
        <p className="entry-help">
            Soroq uses your Google account ID and verified email through Firebase to sign you in and
            check your workspace access.{" "}
            <a
                className="focus-ring"
                href={siteLinks.privacy}
                target="_blank"
                rel="noreferrer"
            >
                Privacy Policy
            </a>
        </p>
    );
}
