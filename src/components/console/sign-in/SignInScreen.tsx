import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { EntryPage } from "@/components/shared/entry";
import { GoogleSignInNotice } from "@/components/shared/entry/GoogleSignInNotice";
import { siteLinks } from "@/lib/config/links";
import { type OperatorAuth } from "@/types/hooks/console/useOperatorAuth";
import { ArrowRight, Loader2 } from "lucide-react";

export function SignInScreen({ auth }: { auth: OperatorAuth }) {
    return (
        <EntryPage area="Console">
            <h1>Sign in to Soroq</h1>
            <p className="lead">
                Track Flutter releases, see how patches perform on devices, and roll back a fix if
                you need to.
            </p>
            <button
                type="button"
                className="focus-ring ink-button sign-in"
                disabled={!auth.configReady}
                onClick={() => void auth.signIn()}
            >
                {auth.configLoading ? "Preparing sign-in…" : "Sign in with Google"}
                {auth.configLoading ? (
                    <Loader2 className="size-4 animate-spin" />
                ) : (
                    <ArrowRight size={17} />
                )}
            </button>
            <GoogleSignInNotice />
            <div className="grid gap-2 empty:hidden mt-5">
                {auth.localPreview && (
                    <StateNotice
                        tone="warning"
                        message="Sign-in is unavailable in this local preview."
                    />
                )}
                {auth.configProblem && (
                    <StateNotice
                        tone="error"
                        message={auth.configProblem}
                    />
                )}
                {auth.authError && (
                    <StateNotice
                        tone="error"
                        message={auth.authError}
                    />
                )}
            </div>
            <p className="entry-help">
                Using the CLI?{" "}
                <a
                    href={siteLinks.guide("authentication")}
                    className="focus-ring"
                >
                    Read the sign-in guide
                </a>
            </p>
        </EntryPage>
    );
}
