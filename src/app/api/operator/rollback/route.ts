import { operator } from "@/lib/server/auth";
import { patch } from "@/network-calls/server/control-plane";

export const POST = operator(({ email }, params) => patch(email, params, "rollback"));
