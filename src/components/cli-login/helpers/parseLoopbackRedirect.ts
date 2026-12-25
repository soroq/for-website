export function parseLoopbackRedirect(raw: string): URL | null {
    if (!raw) {
        return null;
    }

    let url: URL;

    try {
        url = new URL(raw);
    } catch {
        return null;
    }

    if (url.protocol !== "http:") {
        return null;
    }

    if (url.hostname !== "127.0.0.1" && url.hostname !== "localhost") {
        return null;
    }

    return url;
}
