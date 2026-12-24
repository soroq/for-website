// The hosted API's sign-in rules, tested against the real handlers with Firebase and the network replaced.
import { createRequire } from "node:module";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const load = createRequire(import.meta.url);
const API = "../../../api";
const { googleIdentity } = load(`${API}/_lib/identity.js`);
const firebase = load(`${API}/_lib/firebase-admin.js`);

const google = { email: "Ada@Example.com ", email_verified: true, firebase: { sign_in_provider: "google.com" } };

type Sent = { url: string; headers: Record<string, string>; body?: string };
let sent: Sent[] = [];

function response() {
  const headers: Record<string, string> = {};
  return {
    statusCode: 0,
    text: "",
    headers,
    setHeader(name: string, value: string) { headers[name.toLowerCase()] = value; },
    end(body?: string | Buffer) { this.text = body ? body.toString() : ""; },
  };
}

function signedInAs(claims: unknown) {
  const verifyIdToken = vi.fn(async () => claims);
  // The handlers read getFirebaseAdminApp when they load, so replace it first and load them fresh.
  firebase.getFirebaseAdminApp = () => ({ auth: () => ({ verifyIdToken }) });
  for (const file of ["_lib/operator-auth.js", "cli/authorize.js", "_operator/me.js"]) delete load.cache[load.resolve(`${API}/${file}`)];
}

beforeEach(() => {
  sent = [];
  vi.stubEnv("SOROQ_OPERATOR_TOKEN", "site-token");
  vi.stubGlobal("fetch", async (url: string, init: { headers: Record<string, string>; body?: string }) => {
    sent.push({ url, headers: init.headers, body: init.body });
    return new Response(JSON.stringify({ code: "one-time" }), { status: 200, headers: { "content-type": "application/json" } });
  });
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

const refused: [string, unknown][] = [
  ["a password account", { ...google, email_verified: false, firebase: { sign_in_provider: "password" } }],
  ["a password account that says it is verified", { ...google, firebase: { sign_in_provider: "password" } }],
  ["a GitHub account", { ...google, firebase: { sign_in_provider: "github.com" } }],
  ["an unverified Google address", { ...google, email_verified: false }],
  ["a token without the verified claim", { ...google, email_verified: undefined }],
  ["a token without an email", { ...google, email: undefined }],
  ["a token without a provider", { email: "ada@example.com", email_verified: true }],
];

describe("who a sign-in proves you are", () => {
  it("accepts a verified Google account and normalizes its address", () => {
    expect(googleIdentity(google).email).toBe("ada@example.com");
  });
  it.each(refused)("refuses %s", (_name, claims) => {
    expect(() => googleIdentity(claims)).toThrow();
  });
});

describe("POST /api/cli/authorize", () => {
  const request = { method: "POST", headers: {}, body: { id_token: "t", code_challenge: "c", state: "s", redirect_uri: "http://127.0.0.1:1/cb" } };

  it("asks the control plane for a code as the Google account", async () => {
    signedInAs(google);
    const res = response();
    await load(`${API}/cli/authorize.js`)(request, res);
    expect(res.statusCode).toBe(200);
    expect(sent).toHaveLength(1);
    expect(sent[0].headers["X-Soroq-Operator-Email"]).toBe("ada@example.com");
  });
  it.each(refused)("never asks for a code for %s", async (_name, claims) => {
    signedInAs(claims);
    const res = response();
    await load(`${API}/cli/authorize.js`)(request, res);
    expect(res.statusCode).toBe(403);
    expect(sent).toHaveLength(0);
  });
});

describe("the console's API", () => {
  it.each(refused)("refuses %s", async (_name, claims) => {
    signedInAs(claims);
    const res = response();
    await load(`${API}/_operator/me.js`)({ method: "GET", headers: { authorization: "Bearer t" }, query: {} }, res);
    expect(res.statusCode).toBe(403);
  });
  it("accepts a verified Google account", async () => {
    signedInAs(google);
    const res = response();
    await load(`${API}/_operator/me.js`)({ method: "GET", headers: { authorization: "Bearer t" }, query: {} }, res);
    expect(JSON.parse(res.text).email).toBe("ada@example.com");
  });
});

describe("patch downloads", () => {
  const { handlePatchArtifact } = load(`${API}/_lib/patch-artifact-proxy.js`);
  it("carry no credential of the site's", async () => {
    await handlePatchArtifact({ method: "GET", url: "/api/v1/patches/p/bundle?ticket=x", headers: {}, query: { id: "p" } }, response(), "bundle");
    expect(sent[0].url).toContain("/v1/patches/p/bundle?ticket=x");
    expect(sent[0].headers.Authorization).toBeUndefined();
  });
  it("are the only thing the proxy does", async () => {
    const res = response();
    await handlePatchArtifact({ method: "POST", url: "/", headers: {}, query: { id: "p" } }, res, "bundle");
    expect(res.statusCode).toBe(405);
    expect(sent).toHaveLength(0);
  });
});

describe("an upstream refusal", () => {
  it("keeps its status and its words", () => {
    const { notConfigured } = load(`${API}/_lib/http.js`);
    const res = response();
    notConfigured(res, Object.assign(new Error("Control plane returned HTTP 409."), { statusCode: 409, body: { error: "already rolled back" } }));
    expect([res.statusCode, JSON.parse(res.text).error]).toEqual([409, "already rolled back"]);
  });
});
