import { themeScript as init } from "@/constants/theme";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

function start(url: string, cookie = "") {
    const listeners: Record<string, () => void> = {};
    const root = { dataset: {} as Record<string, string>, style: {} };
    const meta = { setAttribute: vi.fn() };
    const document = { cookie, documentElement: root, querySelector: () => meta };
    const history = { replaceState: vi.fn<(state: unknown, title: string, url: URL) => void>() };
    runInNewContext(init, {
        URL,
        URLSearchParams,
        document,
        history,
        location: new URL(url),
        matchMedia: () => ({ matches: false }),
        window: {
            addEventListener: (event: string, fn: () => void) => {
                listeners[event] = fn;
            },
        },
    });

    return { root, document, listeners, history, meta, toggle: listeners["soroq:toggle-theme"] };
}

describe("site palette", () => {
    it("starts dark even on a light device without writing a preference", () => {
        const { root, document, meta } = start("https://soroq.dev/");
        expect(root.dataset.theme).toBe("dark");
        expect(root.dataset.themeChoice).toBeUndefined();
        expect(meta.setAttribute).toHaveBeenLastCalledWith("content", "#101114");
        expect(document.cookie).toBe("");
    });

    it("saves explicit choices and restores them when returning to an open tab", () => {
        const { root, document, meta, toggle, listeners } = start("https://soroq.dev/");
        toggle();
        expect(root.dataset.theme).toBe("light");
        expect(meta.setAttribute).toHaveBeenLastCalledWith("content", "#ffffff");
        expect(document.cookie).toContain("soroq_theme=light");
        expect(document.cookie).toContain("Domain=soroq.dev; Secure");
        const docs = start("https://docs.soroq.dev/", document.cookie);
        expect(docs.root.dataset.theme).toBe("light");
        docs.toggle();
        expect(docs.document.cookie).toContain("soroq_theme=dark");
        document.cookie = docs.document.cookie;
        listeners.focus();
        expect(root.dataset.theme).toBe("dark");
    });

    it.each(["soroq.dev", "console.soroq.dev", "docs.soroq.dev"])(
        "respects a saved choice on %s",
        (host) => {
            const { root, history } = start(
                "https://" + host + "/?theme=dark",
                "a=1; soroq_theme=light; b=2",
            );

            expect(root.dataset.theme).toBe("light");
            expect(history.replaceState).not.toHaveBeenCalled();
        },
    );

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
        expect(root.dataset.theme).toBe("light");
    });
});
