import { PRODUCT } from "@/lib/config/product";
import { describe, expect, it } from "vitest";

import { linksForHost } from "@/lib/config/links";

describe("navigation between sites", () => {
    it.each(["localhost", "127.0.0.1", "[::1]"])("previews all three sites on %s", (host) => {
        const links = linksForHost(host);
        expect(links.home).toBe("/");
        expect(links.docs).toBe("/docs");
        expect(links.console).toBe("/operator");
        expect(links.guide("product-status#versions")).toBe("/product-status#versions");
    });

    it.each([
        ["soroq.dev", "home"],
        ["docs.soroq.dev", "docs-home"],
        ["console.soroq.dev", "console"],
    ])("keeps the published destinations on %s", (host) => {
        const links = linksForHost(host);

        expect(links.home).toBe(PRODUCT.hostedLoginUrl + "/");
        expect(links.docs).toBe(PRODUCT.docsUrl);
        expect(links.guide("cli")).toBe(PRODUCT.docsUrl + "cli");
        expect(links.console).toBe(PRODUCT.consoleUrl);
    });
});
