import { Wordmark } from "@/components/shared/brand/marks/Wordmark";
import { siteLinks } from "@/lib/config/links";
import { PRODUCT } from "@/lib/config/product";
import Link from "next/link";

export function Footer() {
    return (
        <footer>
            <div className="frame">
                <Link
                    prefetch={false}
                    className="wordmark"
                    href="/"
                >
                    <Wordmark />
                </Link>
                <nav aria-label="Footer">
                    <a href={siteLinks.docs}>Docs</a>
                    <a href={siteLinks.guide("security-model")}>Security</a>
                    <a href={siteLinks.privacy}>Privacy Policy</a>
                    <a href={siteLinks.guide("product-status")}>CLI {PRODUCT.cliVersion}</a>
                    <a href={siteLinks.console}>Console</a>
                    <a href="https://github.com/soroq">GitHub</a>
                </nav>
                <span>© {new Date().getFullYear()} Soroq</span>
            </div>
        </footer>
    );
}
