import { queryState } from "@/lib/utils/apiState";
import { createOperatorApi, errorMessage, fetchFirebaseConfig } from "@/network-calls/console";
import { loadFirebase, signInWithGoogle } from "@/network-calls/firebase";
import { type ApiState, type FirebaseAuthUser, type FirebaseConfigResponse } from "@/types/console";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

export function useOperatorAuth() {
    const configQuery = useQuery({
        queryKey: ["firebase-config"],
        queryFn: fetchFirebaseConfig,
        staleTime: Infinity,
    });

    const config = queryState(configQuery);
    const { user, resolved, authError, setAuthError } = useSession(configQuery.data);

    const api = useMemo(
        () => createOperatorApi(async () => (user ? user.getIdToken() : null)),
        [user],
    );

    const profile = queryState(
        useQuery({
            queryKey: ["operator", user?.email],
            enabled: !!user,
            gcTime: 0,
            queryFn: async () => {
                if (!user) throw new Error("Sign in first.");

                return api.me(await user.getIdToken());
            },
        }),
    );

    const signIn = useCallback(async () => {
        setAuthError(null);

        try {
            if (config.status !== "ready") throw new Error("Sign-in is not ready yet.");
            await signInWithGoogle(true);
        } catch (error) {
            setAuthError(errorMessage(error));
        }
    }, [config.status, setAuthError]);

    const signOut = useCallback(async () => {
        setAuthError(null);

        try {
            await window.firebase?.auth().signOut();
        } catch (error) {
            setAuthError(errorMessage(error));
        }
    }, [setAuthError]);

    const { configReady, localPreview, configProblem } = getConfigStatus(config);

    return {
        api,
        user,
        profile,
        signedIn: Boolean(user) && profile.status === "ready",
        /** Still finding out whether there is a session (or still asking /me about it). */
        checking:
            (!resolved && !configQuery.isError) || (Boolean(user) && profile.status === "loading"),
        email: profile.data?.email || user?.email || "",
        isAdmin: Boolean(profile.data?.is_admin),
        configReady,
        configLoading: config.status === "idle" || config.status === "loading",
        configProblem,
        localPreview,
        authError: authError || profile.error || "",
        signIn,
        signOut,
    };
}

function useSession(settings?: FirebaseConfigResponse) {
    const [user, setUser] = useState<FirebaseAuthUser | null>(null);
    const [authError, setAuthError] = useState<string | null>(null);
    const [resolved, setResolved] = useState(false);
    useEffect(() => {
        if (!settings) return;
        let cancelled = false;
        let unsubscribe: (() => void) | undefined;

        async function connect(firebaseConfig: FirebaseConfigResponse) {
            const firebase = await loadFirebase();
            if (cancelled) return;
            if (!firebase.apps.length) firebase.initializeApp(firebaseConfig.firebase);
            const session = firebase.auth();

            try {
                await session.getRedirectResult();
            } catch (err) {
                if (!cancelled) setAuthError(errorMessage(err));
            }

            if (cancelled) return;
            unsubscribe = session.onAuthStateChanged((next) => {
                if (cancelled) return;
                setUser(next);
                setResolved(true);
                if (next) setAuthError(null);
            });
        }

        void connect(settings).catch((error: unknown) => {
            if (cancelled) return;
            setAuthError(errorMessage(error));
            setResolved(true);
        });

        return () => {
            cancelled = true;
            unsubscribe?.();
        };
    }, [settings]);

    return { user, resolved, authError, setAuthError };
}

function getConfigStatus(config: ApiState<FirebaseConfigResponse>) {
    const configReady =
        config.status === "ready" &&
        Boolean(config.data?.firebase?.apiKey && config.data?.firebase?.projectId);

    const isLocal =
        typeof window !== "undefined" &&
        ["127.0.0.1", "localhost"].includes(window.location.hostname);

    const localPreview =
        isLocal &&
        config.status === "error" &&
        (config.error ?? "").toLowerCase().includes("http 404");

    const configProblem = (() => {
        if (localPreview) return "";
        if (config.status === "error") return `Sign-in is not configured: ${config.error}`;
        if (config.status === "ready" && !configReady)
            return "Sign-in is not configured: the Firebase public config is missing apiKey or projectId.";

        return "";
    })();

    return { configReady, localPreview, configProblem };
}
