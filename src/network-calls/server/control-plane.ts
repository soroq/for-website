import { backend } from "@/lib/config/server";
import { failure, json } from "@/lib/server/http";
import type { Operator } from "@/types/server";
import { client } from "../client";

export async function forwardJSON(
    email: string,
    path: string,
    method: "GET" | "POST" = "GET",
    data?: unknown,
) {
    const { url, token } = backend();

    const result = await client.request<unknown>({
        method,
        baseURL: url,
        url: path,
        data,
        maxRedirects: 0,
        headers: {
            "X-Soroq-Operator-Email": email,
            ...(token ? { Authorization: "Bearer " + token } : {}),
        },
    });

    if (result.status === 204) return new Response(null, { status: 204 });
    if (typeof result.data === "string")
        return json(result.data ? { raw: result.data } : {}, result.status);

    return json(result.data, result.status);
}

export async function list(user: Operator, path: string) {
    const result = await forwardJSON(user.email, path);
    const body: unknown = await result.json();
    if (result.ok) return body;

    const error =
        body && typeof body === "object" && "error" in body && typeof body.error === "string"
            ? body.error
            : "Control plane returned HTTP " + result.status + ".";

    if (
        !user.isAdmin &&
        result.status === 403 &&
        /operator\b.*\bnot allowed|not allowlisted|not eligible/i.test(JSON.stringify(body))
    )
        return [];

    return failure(error, result.status >= 500 ? 502 : result.status);
}

export async function inventory(
    user: Operator,
    kind: "apps" | "releases" | "patches",
    query: URLSearchParams,
) {
    const params = new URLSearchParams();

    const keys =
        kind === "patches"
            ? ["app_id", "release_id", "runtime_id", "channel", "track"]
            : ["app_id"];

    if (kind !== "apps") {
        for (const key of keys) {
            const value = query.get(key)?.trim();
            if (value) params.set(key, value);
        }

        if (!params.has("app_id") && !user.isAdmin) return json([]);
    }

    const data = await list(user, "/v1/" + kind + (params.size ? "?" + params.toString() : ""));

    return data instanceof Response ? data : json(data);
}

export function patch(email: string, params: URLSearchParams, action: "health" | "rollback") {
    const id = params.get("patch_id")?.trim();
    if (!id || id === "." || id === "..")
        return failure("Missing required query parameter: patch_id", 400);

    return forwardJSON(
        email,
        "/v1/patches/" + encodeURIComponent(id) + "/" + action,
        action === "health" ? "GET" : "POST",
    );
}
