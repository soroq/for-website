import { getFirebaseAuth } from "@/network-calls/firebase";
import { type Phase } from "@/types/cli-login";
import { type FirebaseAuthUser } from "@/types/console";
import { useEffect, useState } from "react";

export function useCliSession() {
    const [phase, setPhase] = useState<Phase>("loading");
    const [user, setUser] = useState<FirebaseAuthUser | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        let unsubscribe: (() => void) | undefined;
        getFirebaseAuth()
            .then((auth) => {
                if (!active) return;
                unsubscribe = auth.onAuthStateChanged(onUser);
            })
            .catch(onError);

        function onUser(next: FirebaseAuthUser | null) {
            if (!active) {
                return;
            }

            setUser(next && next.email ? next : null);
            setPhase((prev) => {
                if (prev === "authorizing" || prev === "redirecting") return prev;
                if (next && next.email) return "signed_in";

                return "signed_out";
            });
        }

        function onError(err: unknown) {
            if (active) {
                setError(err instanceof Error ? err.message : "Could not initialize sign-in.");
                setPhase("signed_out");
            }
        }

        return () => {
            active = false;
            unsubscribe?.();
        };
    }, []);

    return { phase, user, error, setPhase, setError };
}
