import { access, credentials } from "@/lib/config/server";
import type { Identity, Operation } from "@/types/server";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { failure, handle } from "./http";

export function googleIdentity(claims: Identity) {
    if (claims.firebase?.sign_in_provider !== "google.com")
        return failure("Sign in with Google to use Soroq.", 403);
    if (claims.email_verified !== true || typeof claims.email !== "string" || !claims.email.trim())
        return failure("This Google account has no verified email address.", 403);

    return claims.email.trim().toLowerCase();
}

export async function verify(token: string) {
    if (!token) return failure("Sign in as an operator first.", 401);
    const app = getApps()[0] ?? initializeApp({ credential: cert(credentials()) });

    try {
        return googleIdentity(await getAuth(app).verifyIdToken(token));
    } catch {
        return failure("Operator token verification failed.", 401);
    }
}

export function operator(operation: Operation) {
    return (request: Request) =>
        handle(async () => {
            const header = request.headers.get("authorization");
            const email = await verify(header?.startsWith("Bearer ") ? header.slice(7).trim() : "");
            if (typeof email !== "string") return email;
            const { allowed, admins } = access();
            if (allowed.length && !allowed.includes(email))
                return failure(
                    "Operator " + email + " is not allowlisted for this hosted surface.",
                    403,
                );

            return operation(
                { email, isAdmin: admins.includes(email) },
                new URL(request.url).searchParams,
            );
        });
}
