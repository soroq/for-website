import { operator } from "@/lib/server/auth";
import { inventory } from "@/network-calls/server/control-plane";

export const GET = operator((user, params) => inventory(user, "releases", params));
