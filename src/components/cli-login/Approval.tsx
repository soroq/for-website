import type { ApprovalProps } from "@/types/cli-login/Approval";

export function Approval({
    mismatch,
    user,
    params,
    handleSwitchAccount,
    handleContinue,
    phase,
    handleCancel,
}: ApprovalProps) {
    return (
        <div className="mt-6">
            {mismatch ? (
                <div className="mb-4 rounded-xl border border-warning/50 bg-warning/10 p-3 text-sm">
                    <p className="font-medium text-warning-foreground">
                        You are signed in as {user.email}, not the requested {params.emailHint}.
                    </p>
                    <button
                        type="button"
                        onClick={() => void handleSwitchAccount()}
                        className="mt-2 text-xs font-medium underline underline-offset-2"
                    >
                        Switch account
                    </button>
                </div>
            ) : null}

            <p className="text-sm text-muted-foreground">Continue as</p>
            <p className="mt-0.5 font-medium">{user.email}</p>

            <div className="mt-5 flex gap-3">
                <button
                    type="button"
                    onClick={() => void handleContinue()}
                    disabled={phase === "authorizing" || phase === "redirecting"}
                    className="ink-button flex-1 focus-ring"
                >
                    {phase === "authorizing" || phase === "redirecting"
                        ? "Authorizing…"
                        : "Continue"}
                </button>
                <button
                    type="button"
                    onClick={handleCancel}
                    disabled={phase === "authorizing" || phase === "redirecting"}
                    className="flex-1 rounded-lg border border-border bg-transparent px-4 py-2.5 text-sm font-medium focus-ring hover:bg-secondary disabled:opacity-60"
                >
                    Cancel
                </button>
            </div>

            {!mismatch ? (
                <button
                    type="button"
                    onClick={() => void handleSwitchAccount()}
                    className="mt-3 text-xs text-muted-foreground underline underline-offset-2"
                >
                    Use a different account
                </button>
            ) : null}
        </div>
    );
}
