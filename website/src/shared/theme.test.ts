import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

const init = readFileSync("website/src/shared/theme-init.js", "utf8");

// Run the same pre-paint script that Vite places before the React entry.
function start(url: string, cookie = "") {
  const listeners: Record<string, () => void> = {};
  const media = {
    matches: false,
    addEventListener: (_: string, fn: () => void) => {
      listeners.os = fn;
    },
  };
  const root = { dataset: {} as Record<string, string>, style: {} };
  const meta = { setAttribute: vi.fn() };
  const document = { cookie, documentElement: root, querySelector: () => meta };
  const history = { replaceState: vi.fn() };
  runInNewContext(init, {
    URL,
    URLSearchParams,
    document,
    history,
    location: new URL(url),
    matchMedia: () => media,
    window: {
      addEventListener: (event: string, fn: () => void) => {
        listeners[event] = fn;
      },
    },
  });
  return { root, document, media, listeners, history, meta, toggle: listeners["soroq:toggle-theme"] };
}

describe("site palette", () => {
  it("tracks the device until a visitor chooses a palette", () => {
    const { root, document, media, listeners, meta, toggle } = start("https://soroq.dev/");
    expect(root.dataset.theme).toBe("light");
    media.matches = true;
    listeners.os();
    expect(root.dataset.theme).toBe("dark");
    expect(meta.setAttribute).toHaveBeenLastCalledWith("content", "#101114");
    expect(document.cookie).toBe("");
    toggle();
    listeners.os();
    expect(root.dataset.theme).toBe("light");
    expect(document.cookie).toContain("soroq_theme=light");
    expect(document.cookie).toContain("Domain=soroq.dev; Secure");
  });

  it.each(["soroq.dev", "console.soroq.dev", "docs.soroq.dev"])("respects a saved choice on %s", (host) => {
    const { root, history } = start("https://" + host + "/?theme=light", "a=1; soroq_theme=dark; b=2");
    expect(root.dataset.theme).toBe("dark");
    expect(history.replaceState).not.toHaveBeenCalled();
  });

  it("preserves routes and fragments when consuming a local preview link", () => {
    const { root, document, history } = start(
      "http://localhost:5173/operator?theme=dark&tab=developer#example",
    );
    expect(root.dataset.themeChoice).toBe("dark");
    expect(document.cookie).not.toContain("Domain=");
    expect(history.replaceState.mock.calls[0][2].href).toBe(
      "http://localhost:5173/operator?tab=developer#example",
    );
  });

  it("still switches when cookies are blocked", () => {
    const { document, root, toggle, listeners } = start("https://soroq.dev");
    Object.defineProperty(document, "cookie", {
      get() {
        throw new Error("Blocked");
      },
      set() {
        throw new Error("Blocked");
      },
    });
    toggle();
    listeners.focus();
    expect(root.dataset.theme).toBe("dark");
  });
});
