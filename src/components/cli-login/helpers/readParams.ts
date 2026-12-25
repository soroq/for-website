import { type LoginParams } from "@/types/cli-login";

export function readParams(q: Pick<URLSearchParams, "get">): LoginParams {
    return {
        redirectUri: q.get("redirect_uri") || "",
        state: q.get("state") || "",
        codeChallenge: q.get("code_challenge") || "",
        codeChallengeMethod: q.get("code_challenge_method") || "S256",
        api: q.get("api") || "",
        emailHint: (q.get("email_hint") || "").trim(),
    };
}
