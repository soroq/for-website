import { parseLoopbackRedirect } from "@/components/cli-login/helpers/parseLoopbackRedirect";
import { readParams } from "@/components/cli-login/helpers/readParams";
import { sameEmail } from "@/components/cli-login/helpers/sameEmail";
import { siteLinks } from "@/lib/config/links";
import { PRODUCT } from "@/lib/config/product";
import { authorize } from "@/network-calls/console";
import { signInWithGoogle, signOut } from "@/network-calls/firebase";
import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { useCliSession } from "./useCliSession";

export function useCliLogin() {
    const query = useSearchParams();
    const params = readParams(query);
    const redirect = useMemo(() => parseLoopbackRedirect(params.redirectUri), [params.redirectUri]);
    const apiLabel = params.api || PRODUCT.apiBaseUrl;

    const { phase, user, error, setPhase, setError } = useCliSession();

    const redirectBack = useCallback(
        (extra: Record<string, string>) => {
            if (!redirect) {
                return;
            }

            const target = new URL(redirect.toString());

            if (params.state) {
                target.searchParams.set("state", params.state);
            }

            for (const [key, value] of Object.entries(extra)) {
                target.searchParams.set(key, value);
            }

            setPhase("redirecting");
            window.location.assign(target.toString());
        },
        [redirect, params.state, setPhase],
    );

    const handleSignIn = useCallback(async () => {
        setError(null);

        try {
            await signInWithGoogle();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Sign-in failed.");
        }
    }, [setError]);

    const handleSwitchAccount = useCallback(async () => {
        setError(null);

        try {
            await signOut();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Sign-out failed.");
        }
    }, [setError]);

    const handleContinue = useCallback(async () => {
        if (!user || !redirect) {
            return;
        }

        setError(null);
        setPhase("authorizing");

        try {
            const idToken = await user.getIdToken();

            const payload = await authorize({
                id_token: idToken,
                code_challenge: params.codeChallenge,
                code_challenge_method: params.codeChallengeMethod,
                state: params.state,
                redirect_uri: params.redirectUri,
            });

            if (!payload.code) throw new Error("Authorization failed.");
            redirectBack({ code: payload.code });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Authorization failed.");
            setPhase("signed_in");
        }
    }, [user, redirect, params, redirectBack, setError, setPhase]);

    const handleCancel = useCallback(() => {
        if (redirect) {
            redirectBack({ error: "access_denied" });
        } else {
            window.location.assign(siteLinks.home);
        }
    }, [redirect, redirectBack]);

    const mismatch = !!(user && params.emailHint && !sameEmail(user.email, params.emailHint));

    return {
        params,
        redirect,
        apiLabel,
        phase,
        user,
        error,
        mismatch,
        handleContinue,
        handleCancel,
        handleSwitchAccount,
        handleSignIn,
    };
}
