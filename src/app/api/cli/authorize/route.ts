import { verify } from "@/lib/server/auth";
import { handle } from "@/lib/server/http";
import { forwardJSON } from "@/network-calls/server/control-plane";
import type { JsonRecord } from "@/types/console";

export function POST(request: Request) {
    return handle(async () => {
        const body = (await request.json().catch(() => null)) as JsonRecord | null;
        const email = await verify(typeof body?.id_token === "string" ? body.id_token.trim() : "");
        if (typeof email !== "string") return email;

        return forwardJSON(email, "/v1/cli/auth/authorize", "POST", {
            code_challenge: body?.code_challenge,
            code_challenge_method: body?.code_challenge_method || "S256",
            state: body?.state,
            redirect_uri: body?.redirect_uri,
        });
    });
}
