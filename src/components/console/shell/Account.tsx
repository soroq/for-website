import type { AccountProps } from "@/types/console/shell/Account";
import { LogIn, LogOut } from "lucide-react";

export function Account({
    operatorEmail,
    signedIn,
    onSignOut,
    onSignIn,
    configReady,
}: AccountProps) {
    return (
        <div className="workspace-account">
            <div className="flex items-center gap-2.5 rounded-md border border-border bg-card p-2">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-[0.7rem] font-semibold text-brand">
                    {(operatorEmail || "?").slice(0, 1).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs text-secondary-foreground">
                    {signedIn ? operatorEmail : "Not signed in"}
                </span>
                {signedIn ? (
                    <button
                        type="button"
                        onClick={onSignOut}
                        className="focus-ring grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                        aria-label="Sign out"
                        title="Sign out"
                    >
                        <LogOut className="size-4" />
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={onSignIn}
                        disabled={!configReady}
                        className="focus-ring grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40"
                        aria-label="Sign in"
                        title="Sign in"
                    >
                        <LogIn className="size-4" />
                    </button>
                )}
            </div>
        </div>
    );
}
