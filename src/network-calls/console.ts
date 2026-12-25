import {
    type FirebaseConfigResponse,
    type JsonRecord,
    type OperatorProfile,
} from "@/types/console";
import { type TokenSource } from "@/types/network-calls/console";
import { type AxiosRequestConfig } from "axios";
import { client } from "./client";

export function errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}

export function extractApiError(payload: unknown): string | null {
    if (!payload || typeof payload !== "object") return null;
    const record = payload as JsonRecord;
    const message = typeof record.error === "string" ? record.error : null;
    const detail = typeof record.detail === "string" ? record.detail : null;
    if (message && detail) return `${message} ${detail}`;

    return message || detail;
}

async function request<T>(path: string, config?: AxiosRequestConfig) {
    const { data, status } = await client.request<unknown>({ ...config, url: path });
    if (typeof data === "string")
        throw new Error("The server answered HTTP " + status + " with something other than JSON.");
    if (status < 200 || status >= 300)
        throw new Error(extractApiError(data) ?? "Request failed with HTTP " + status);

    return data as T;
}

export function fetchFirebaseConfig() {
    return request<FirebaseConfigResponse>("/api/operator/firebase-config");
}

export function authorize(payload: Record<string, string>) {
    return request<{ code?: string }>("/api/cli/authorize", { method: "POST", data: payload });
}

export function query(params: Record<string, string>): string {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params))
        if (value.trim()) search.set(key, value.trim());
    const text = search.toString();

    return text ? `?${text}` : "";
}

export function createOperatorApi(getToken: TokenSource) {
    async function call<T>(
        path: string,
        init: { method?: "GET" | "POST"; signal?: AbortSignal; token?: string } = {},
    ): Promise<T> {
        const token = init.token ?? (await getToken());
        if (!token) throw new Error("Sign in as an operator before calling the control plane.");

        return request<T>(path, {
            method: init.method ?? "GET",
            headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
            signal: init.signal,
        });
    }

    return {
        /** Called with the token from sign-in itself, before the session is stored. */
        me: (token: string) => call<OperatorProfile>("/api/operator/me", { token }),
        healthz: (signal?: AbortSignal) => call<JsonRecord>("/api/operator/healthz", { signal }),
        productReadiness: (signal?: AbortSignal) =>
            call<JsonRecord>("/api/operator/product-readiness", { signal }),
        apps: (signal?: AbortSignal) => call<unknown>("/api/operator/apps", { signal }),
        /** Every release the operator can see (all apps), so the console knows each app's platforms. */
        releases: (signal?: AbortSignal) => call<unknown>("/api/operator/releases", { signal }),
        patches: (appId: string, signal?: AbortSignal) =>
            call<unknown>(`/api/operator/patches${query({ app_id: appId })}`, { signal }),
        analytics: (appId: string, signal?: AbortSignal) =>
            call<JsonRecord>(`/api/operator/analytics${query({ app_id: appId })}`, { signal }),
        patchHealth: (patchId: string, signal?: AbortSignal) =>
            call<JsonRecord>(`/api/operator/patch-health${query({ patch_id: patchId })}`, {
                signal,
            }),
        rollback: (patchId: string) =>
            call<JsonRecord>(`/api/operator/rollback${query({ patch_id: patchId })}`, {
                method: "POST",
            }),
    };
}
