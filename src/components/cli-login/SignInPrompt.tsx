import type { SignInPromptProps } from "@/types/cli-login/SignInPrompt";

export function SignInPrompt({ params, handleSignIn }: SignInPromptProps) {
    return (
        <div className="mt-6">
            <p className="text-sm text-muted-foreground">
                Sign in with the Google account that is enabled for Soroq.
                {params.emailHint ? (
                    <>
                        {" "}
                        The CLI requested{" "}
                        <span className="font-medium text-foreground">{params.emailHint}</span>.
                    </>
                ) : null}
            </p>
            <button
                type="button"
                onClick={() => void handleSignIn()}
                className="ink-button mt-4 w-full focus-ring"
            >
                Continue with Google
            </button>
        </div>
    );
}
