import { POST as authorize } from "@/app/api/cli/authorize/route";
import { GET as me } from "@/app/api/operator/me/route";
import { GET as patches } from "@/app/api/operator/patches/route";
import { GET as releases } from "@/app/api/operator/releases/route";
import { POST as rollback } from "@/app/api/operator/rollback/route";
import { googleIdentity } from "@/lib/server/auth";
import { artifact } from "@/network-calls/server/artifacts";
import type { Identity } from "@/types/server";
import { Readable } from "node:stream";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    verifyIdToken: vi.fn<(token: string) => Promise<Identity>>(),
    request: vi.fn(),
    get: vi.fn(),
}));

vi.mock("firebase-admin/app", () => ({ getApps: () => [{}] }));
vi.mock("firebase-admin/auth", () => ({ getAuth: () => ({ verifyIdToken: mocks.verifyIdToken }) }));
vi.mock("@/network-calls/client", () => ({ client: mocks }));

const google = {
    email: "Ada@Example.com ",
    email_verified: true,
    firebase: { sign_in_provider: "google.com" },
};

const refused: [string, Identity][] = [
    [
        "an unverified password account",
        { ...google, email_verified: false, firebase: { sign_in_provider: "password" } },
    ],
    ["a verified password account", { ...google, firebase: { sign_in_provider: "password" } }],
    ["a GitHub account", { ...google, firebase: { sign_in_provider: "github.com" } }],
    ["an unverified address", { ...google, email_verified: false }],
    ["no verification claim", { ...google, email_verified: undefined }],
    ["no email", { ...google, email: undefined }],
    ["no provider", { ...google, firebase: undefined }],
];

function signed(path: string, method = "GET") {
    return new Request("https://console.soroq.dev/api/operator/" + path, {
        method,
        headers: { Authorization: "Bearer user-token" },
    });
}

function cliRequest() {
    return new Request("https://soroq.dev/api/cli/authorize", {
        method: "POST",
        body: JSON.stringify({
            id_token: "user-token",
            code_challenge: "challenge",
            state: "state",
            redirect_uri: "http://localhost:9000/cb",
        }),
    });
}

beforeEach(() => {
    vi.stubEnv("SOROQ_OPERATOR_ALLOWED_EMAILS", "");
    vi.stubEnv("SOROQ_OPERATOR_ADMIN_EMAILS", "");
    vi.stubEnv("SOROQ_CONTROL_PLANE_OPERATOR_TOKEN", "site-token");
    mocks.verifyIdToken.mockResolvedValue(google);
    mocks.request.mockResolvedValue({ status: 200, data: { code: "one-time" } });
});
afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetAllMocks();
});
describe("Google identity", () => {
    it("normalizes the verified address", () => {
        expect(googleIdentity(google)).toBe("ada@example.com");
    });
    it.each(refused)("rejects %s", (_name, claims) => {
        expect(googleIdentity(claims)).toMatchObject({ status: 403 });
    });
    it.each(refused)("blocks CLI approval for %s", async (_name, claims) => {
        mocks.verifyIdToken.mockResolvedValue(claims);
        expect((await authorize(cliRequest())).status).toBe(403);
        expect(mocks.request).not.toHaveBeenCalled();
    });
    it.each(refused)("blocks console access for %s", async (_name, claims) => {
        mocks.verifyIdToken.mockResolvedValue(claims);
        expect((await me(signed("me"))).status).toBe(403);
    });
    it("checks admin emails separately from the allowlist", async () => {
        vi.stubEnv("SOROQ_OPERATOR_ADMIN_EMAILS", "ada@example.com");
        expect(await (await me(signed("me"))).json()).toEqual({
            email: "ada@example.com",
            ok: true,
            is_admin: true,
        });
        vi.stubEnv("SOROQ_OPERATOR_ALLOWED_EMAILS", "other@example.com");
        expect((await me(signed("me"))).status).toBe(403);
    });
    it("does not forward the ID token to the control plane", async () => {
        const response = await authorize(cliRequest());
        expect(response.status).toBe(200);
        expect(mocks.verifyIdToken).toHaveBeenCalledWith("user-token");
        expect(mocks.request).toHaveBeenCalledWith(
            expect.objectContaining({
                method: "POST",
                url: "/v1/cli/auth/authorize",
                headers: {
                    "X-Soroq-Operator-Email": "ada@example.com",
                    Authorization: "Bearer site-token",
                },
                data: {
                    code_challenge: "challenge",
                    code_challenge_method: "S256",
                    state: "state",
                    redirect_uri: "http://localhost:9000/cb",
                },
            }),
        );
    });
    it("rejects malformed sign-in requests", async () => {
        expect(
            (
                await authorize(
                    new Request("https://soroq.dev/api/cli/authorize", {
                        method: "POST",
                        body: "{",
                    }),
                )
            ).status,
        ).toBe(401);
        expect(mocks.request).not.toHaveBeenCalled();
    });
});
describe("operator scope", () => {
    it("requires a session before fetching inventory", async () => {
        expect(
            (await releases(new Request("https://soroq.dev/api/operator/releases"))).status,
        ).toBe(401);
        expect(mocks.request).not.toHaveBeenCalled();
    });
    it("does not list unscoped patches or releases for ordinary users", async () => {
        expect(await (await patches(signed("patches"))).json()).toEqual([]);
        expect(await (await releases(signed("releases"))).json()).toEqual([]);
        expect(mocks.request).not.toHaveBeenCalled();
    });
    it("forwards only supported patch filters", async () => {
        await patches(signed("patches?app_id=a&channel=stable&extra=1"));
        expect(mocks.request).toHaveBeenCalledWith(
            expect.objectContaining({ url: "/v1/patches?app_id=a&channel=stable" }),
        );
    });
    it("preserves a rollback refusal", async () => {
        mocks.request.mockResolvedValue({ status: 409, data: { error: "already rolled back" } });
        const response = await rollback(signed("rollback?patch_id=p", "POST"));
        expect(response.status).toBe(409);
        expect(await response.json()).toEqual({ error: "already rolled back" });
    });
});
describe("artifact streaming", () => {
    it("passes through ticket, range and bytes without site or browser credentials", async () => {
        mocks.get.mockResolvedValue({
            status: 206,
            headers: { "content-range": "bytes 0-2/10" },
            data: Readable.from([Buffer.from("abc")]),
        });

        const req = new Request("https://soroq.dev/api/v1/patches/p/bundle?ticket=x", {
            headers: { Range: "bytes=0-2", Authorization: "Bearer browser" },
        });

        const res = await artifact(req, "p", "bundle");
        expect(res.status).toBe(206);
        expect(res.headers.get("content-range")).toBe("bytes 0-2/10");
        expect(await res.text()).toBe("abc");
        expect(mocks.get).toHaveBeenCalledWith(
            "/v1/patches/p/bundle?ticket=x",
            expect.objectContaining({
                headers: {
                    Range: "bytes=0-2",
                    Accept: "application/json",
                    "Accept-Encoding": "identity",
                },
            }),
        );
    });
    it("does not proxy other actions", async () => {
        expect((await artifact(signed("patches"), "p", "rollback")).status).toBe(404);
        expect(mocks.get).not.toHaveBeenCalled();
    });
});
