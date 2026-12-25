import { operator } from "@/lib/server/auth";
import { failure } from "@/lib/server/http";
import { forwardJSON } from "@/network-calls/server/control-plane";

export const GET = operator(({ email }, params) => {
    const id = params.get("app_id")?.trim();
    if (!id) return failure("Missing required query parameter: app_id", 400);

    return forwardJSON(email, "/v1/analytics?app_id=" + encodeURIComponent(id));
});
