import { describe, expect, it } from "vitest";
import { PRODUCT } from "@/lib/productConstants";
import { resolveRoute } from "@/routes";
import { linksForHost } from "./siteLinks";

describe("navigation between sites", () => {
  it.each(["localhost", "127.0.0.1", "[::1]"])("previews all three sites on %s", (host) => {
    const links = linksForHost(host);
    expect(resolveRoute(links.home, host).kind).toBe("home");
    expect(resolveRoute(links.docs, host).kind).toBe("docs-home");
    expect(resolveRoute(links.console, host).kind).toBe("console");
    expect(links.guide("product-status#versions")).toBe("/product-status#versions");
  });

  it.each([
    ["soroq.dev", "home"],
    ["docs.soroq.dev", "docs-home"],
    ["console.soroq.dev", "console"],
  ])("keeps the published destinations on %s", (host, kind) => {
    const links = linksForHost(host);
    expect(resolveRoute("/", host).kind).toBe(kind);
    expect(links.home).toBe(PRODUCT.hostedLoginUrl + "/");
    expect(links.docs).toBe(PRODUCT.docsUrl);
    expect(links.guide("cli")).toBe(PRODUCT.docsUrl + "cli");
    expect(links.console).toBe(PRODUCT.consoleUrl);
    expect(resolveRoute("/missing", host).kind).toBe("not-found");
  });
});
