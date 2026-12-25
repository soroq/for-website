import { anchorFor, docRegistry } from "@/components/docs/helpers/registry";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const nginx = readFileSync("deploy/soroq.conf", "utf8");
const slugs = new Set(docRegistry.map((p) => p.slug));

describe("docs registry", () => {
    it.each([...slugs])("%s resolves from the guide registry", (slug) => {
        expect(docRegistry.filter((page) => page.slug === slug)).toHaveLength(1);
        expect(nginx).toContain("|" + slug);
    });
    it("keeps the three hostnames on one upstream", () => {
        expect(existsSync("src/app/(docs)/[slug]/page.tsx")).toBe(true);
        expect(nginx).toMatch(/docs\.soroq\.dev\s+\/docs;/);
        expect(nginx).toMatch(/console\.soroq\.dev\s+\/operator;/);
        expect(nginx).toContain("$soroq_home$is_args$args");
    });
    it("only links to pages that exist", () => {
        for (const page of docRegistry) {
            for (const link of page.related ?? [])
                expect(slugs, `${page.slug} -> ${link.slug}`).toContain(link.slug);
        }
    });

    it("gives every section of a page its own anchor", () => {
        for (const page of docRegistry) {
            const anchors = page.sections.map((s) => s.anchor);
            expect(new Set(anchors).size, page.slug).toBe(anchors.length);
            for (const s of page.sections) expect(s.anchor).toBe(anchorFor(s.heading));
        }
    });

    it("has a search index built from the current text", () => {
        const index = readFileSync("public/search-index.json", "utf8");
        for (const page of docRegistry)
            expect(index).toContain(JSON.stringify(page.summary).slice(1, -1));
    });
});
