"use client";

import { Approval } from "@/components/cli-login/Approval";
import { SignInPrompt } from "@/components/cli-login/SignInPrompt";
import { CommandBlock } from "@/components/shared/commands/CommandBlock";
import { EntryPage } from "@/components/shared/entry";
import { GoogleSignInNotice } from "@/components/shared/entry/GoogleSignInNotice";
import { useCliLogin } from "@/hooks/cli-login/useCliLogin";
import { siteLinks } from "@/lib/config/links";

export function CliLogin() {
    const {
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
    } = useCliLogin();

    function renderSignIn() {
        if (phase === "loading")
            return <p className="mt-6 text-sm text-muted-foreground">Loading sign-in…</p>;
        if (!user)
            return (
                <SignInPrompt
                    params={params}
                    handleSignIn={handleSignIn}
                />
            );

        return (
            <Approval
                mismatch={mismatch}
                user={user}
                params={params}
                handleSwitchAccount={handleSwitchAccount}
                handleContinue={handleContinue}
                phase={phase}
                handleCancel={handleCancel}
            />
        );
    }

    return (
        <EntryPage area="CLI">
            <h1>Sign in to the CLI</h1>
            {!redirect ? (
                <>
                    <p className="lead">
                        This sign-in link is invalid. Request a new link from your terminal.
                    </p>
                    <div className="mt-6">
                        <CommandBlock code="soroq login" />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        The CLI needs a return address on <code>localhost</code> or{" "}
                        <code>127.0.0.1</code>.
                    </p>
                </>
            ) : (
                <>
                    <p className="lead">Confirm the connection to your terminal.</p>
                    <div className="mt-6 rounded-xl border border-border bg-secondary/50 p-4 text-sm">
                        <dl className="space-y-2 text-sm text-muted-foreground">
                            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4">
                                <dt>API environment</dt>
                                <dd className="font-mono text-foreground text-right text-xs break-all">
                                    {apiLabel}
                                </dd>
                            </div>
                            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4">
                                <dt>Returns to</dt>
                                <dd className="font-mono text-foreground text-right text-xs break-all">
                                    {redirect.origin}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {renderSignIn()}
                    <GoogleSignInNotice />

                    {error ? (
                        <p className="mt-5 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                            {error}
                        </p>
                    ) : null}
                </>
            )}
            <p className="entry-help">
                Need help?{" "}
                <a
                    className="focus-ring"
                    href={siteLinks.guide("authentication")}
                >
                    Read the sign-in guide
                </a>
            </p>
        </EntryPage>
    );
}
