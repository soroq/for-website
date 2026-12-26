import { pageBySlug } from "@/components/docs/helpers/registry";
import { default as LandingPage } from "@/components/landing";
import { PRODUCT } from "@/lib/config/product";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

describe("the public landing page", () => {
    const html = renderToStaticMarkup(<LandingPage />);
    const links = Array.from(html.matchAll(/<a [^>]*href="([^"]+)"/g), ([, href]) => href);

    it("links to one destination for each local action", () => {
        const ids = Array.from(html.matchAll(/ id="([^"]+)"/g), ([, id]) => id);
        expect(links).toEqual(expect.arrayContaining(["#how", "#start"]));

        for (const hash of links.filter((href) => href.startsWith("#"))) {
            expect(
                ids.filter((id) => id === hash.slice(1)),
                hash,
            ).toHaveLength(1);
        }
    });

    it("links directly to the Google consent screen privacy policy", () => {
        expect(links).toContain("https://soroq.dev/privacy");
    });

    it("explains the product and Google sign-in outside collapsed questions", () => {
        const visible = html.replace(/<details[\s\S]*?<\/details>/g, "");
        expect(visible).toContain("Soroq helps Flutter developers");
        expect(visible).toContain("Sign in with Google to manage your releases");
        expect(visible).toContain("Firebase Authentication");
    });

    it("points to published guides and existing evidence sections", () => {
        for (const href of links.filter((href) => href.startsWith(PRODUCT.docsUrl))) {
            const [slug, anchor] = href.slice(PRODUCT.docsUrl.length).split("#");
            if (!slug) continue;
            const page = pageBySlug(slug);
            expect(page, href).toBeDefined();
            if (anchor)
                expect(
                    page?.sections.map((section) => section.anchor),
                    href,
                ).toContain(anchor);
        }
    });

    it("starts the demo with the limited rollout from the Android quickstart", () => {
        const example = pageBySlug("getting-started")
            ?.sections.flatMap((section) => section.codeTabs ?? [])
            .find((tab) => tab.platform === "android" && tab.code.startsWith("soroq patch "));

        expect(example?.code).toContain("--rollout 10");
        expect(html.replace(/<[^>]+>/g, "")).toContain(example?.code);
        expect(html.match(/data-selected="true"/g)).toHaveLength(10);
    });
});
