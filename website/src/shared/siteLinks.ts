import { PRODUCT } from "@/lib/productConstants";

// A local preview serves the three sites on one port. Only navigation changes.
// Authentication, API calls, canonical URLs and CLI callbacks keep their own origins.
export function linksForHost(hostname: string) {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
  return {
    home: local ? "/" : PRODUCT.hostedLoginUrl + "/",
    docs: local ? "/docs" : PRODUCT.docsUrl,
    guide: (slug: string) => (local ? "/" : PRODUCT.docsUrl) + slug,
    console: local ? "/operator" : PRODUCT.consoleUrl,
  };
}

export const siteLinks = linksForHost(typeof window === "undefined" ? "" : window.location.hostname);
