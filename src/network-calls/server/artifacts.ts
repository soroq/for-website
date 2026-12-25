import { backend } from "@/lib/config/server";
import { failure } from "@/lib/server/http";
import { Readable } from "node:stream";
import { client } from "../client";

const forwarded = [
    "accept-ranges",
    "cache-control",
    "content-disposition",
    "content-length",
    "content-range",
    "content-type",
    "etag",
    "last-modified",
    "content-encoding",
];

export async function artifact(request: Request, id: string, kind: string) {
    if (kind !== "manifest" && kind !== "bundle") return failure("Not found", 404);
    if (!id || id === "." || id === "..") return failure("patch id is required.", 400);
    const path = "/v1/patches/" + encodeURIComponent(id) + "/" + kind + new URL(request.url).search;

    const upstream = await client.get<Readable>(path, {
        baseURL: backend().url,
        responseType: "stream",
        signal: request.signal,
        maxRedirects: 0,
        decompress: false,
        headers: {
            Accept: request.headers.get("accept") || "application/json",
            "Accept-Encoding": "identity",
            Range: request.headers.get("range") ?? undefined,
        },
    });

    const headers = new Headers();

    for (const key of forwarded) {
        const value: unknown = upstream.headers[key];
        if (typeof value === "string") headers.set(key, value);
    }

    const body = Readable.toWeb(upstream.data) as ReadableStream<Uint8Array>;

    return new Response([204, 304].includes(upstream.status) ? null : body, {
        status: upstream.status,
        headers,
    });
}
