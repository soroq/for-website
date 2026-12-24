import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { PRODUCT } from "@/lib/productConstants";
import { anchorFor, docRegistry } from "./registry";

const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  rewrites: { source: string; destination: string }[];
  redirects: { source: string; destination: string }[];
};
const vite = readFileSync("vite.config.ts", "utf8");
const slugs = new Set(docRegistry.map((p) => p.slug));

describe("docs registry", () => {
  it.each([...slugs])("%s has a page file, a build input and a clean URL", (slug) => {
    expect(existsSync(`website/${slug}.html`)).toBe(true);
    expect(vite).toContain(`website/${slug}.html`);
    expect(vercel.rewrites).toContainEqual({ source: `/${slug}`, destination: `/${slug}.html` });
  });

  it("only links to pages that exist", () => {
    for (const page of docRegistry) {
      for (const link of page.related ?? []) expect(slugs, `${page.slug} -> ${link.slug}`).toContain(link.slug);
    }
  });

  it("gives every section of a page its own anchor", () => {
    for (const page of docRegistry) {
      const anchors = page.sections.map((s) => s.anchor);
      expect(new Set(anchors).size, page.slug).toBe(anchors.length);
      for (const s of page.sections) expect(s.anchor).toBe(anchorFor(s.heading));
    }
  });

  it("sends the retired pages to docs pages that exist", () => {
    for (const old of ["/quickstart", "/control-plane", "/compatibility"]) {
      const to = vercel.redirects.find((r) => r.source === old)?.destination ?? "";
      expect(to.startsWith(PRODUCT.docsUrl)).toBe(true);
      expect(slugs).toContain(to.slice(PRODUCT.docsUrl.length));
    }
  });

  it("has a search index built from the current text", () => {
    const index = readFileSync("website/public/search-index.json", "utf8");
    for (const page of docRegistry) expect(index).toContain(JSON.stringify(page.summary).slice(1, -1));
  });
});
