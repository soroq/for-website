import { operator } from "@/lib/server/auth";
import { json } from "@/lib/server/http";

export const GET = operator(({ email, isAdmin }) => json({ email, is_admin: isAdmin, ok: true }));
