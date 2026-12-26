import { PRODUCT } from "@/lib/config/product";

export const privacyUrl = PRODUCT.hostedLoginUrl + "/privacy";

export function linksForHost(hostname: string) {
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);

    return {
        home: local ? "/" : PRODUCT.hostedLoginUrl + "/",
        privacy: local ? "/privacy" : privacyUrl,
        docs: local ? "/docs" : PRODUCT.docsUrl,
        guide: (slug: string) => (local ? "/" : PRODUCT.docsUrl) + slug,
        console: local ? "/operator" : PRODUCT.consoleUrl,
    };
}

export const siteLinks = linksForHost(process.env.NODE_ENV === "development" ? "localhost" : "");
