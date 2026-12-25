import { handle } from "@/lib/server/http";
import { artifact } from "@/network-calls/server/artifacts";

export async function GET(request: Request, context: RouteContext<"/api/v1/patches/[id]/[kind]">) {
    const { id, kind } = await context.params;

    return handle(() => artifact(request, id, kind));
}
