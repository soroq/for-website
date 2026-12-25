import { operator } from "@/lib/server/auth";
import { forwardJSON } from "@/network-calls/server/control-plane";

export const GET = operator(({ email }) => forwardJSON(email, "/healthz"));
