import { operator } from "@/lib/server/auth";
import { readiness } from "@/lib/server/readiness";

export const GET = operator(readiness);
