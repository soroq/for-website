import type { ReactNode } from "react";
import { Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SoroqMark } from "@/components/SoroqMark";
import { StateNotice } from "@/operator/components/ConsolePrimitives";
import type { OperatorAuth } from "../useOperatorAuth";

function Frame({ children }: { children: ReactNode }) {
  return (
    <main className="login-scene operator-backdrop grid min-h-screen place-items-center overflow-x-hidden px-4 py-10 text-foreground">
      <section className="operator-panel w-full max-w-md p-6 sm:p-8">
        <a href="https://soroq.dev/" className="focus-ring inline-flex items-center gap-3">
          <SoroqMark className="size-9" />
          <span>
            <span className="block text-sm font-semibold tracking-tight">Soroq</span>
            <span className="block text-xs text-muted-foreground">Console</span>
            <span className="sr-only">Back to Soroq home</span>
          </span>
        </a>
        {children}
      </section>
    </main>
  );
}

/** Shown while Firebase restores a session, so a returning operator never sees the sign-in screen flash. */
export function CheckingSession() {
  return (
    <Frame>
      <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        Checking your session…
      </p>
    </Frame>
  );
}

export function SignInScreen({ auth }: { auth: OperatorAuth }) {
  return (
    <Frame>
      <h1 className="mt-6 text-xl font-semibold tracking-[-0.02em]">Sign in to the Soroq console</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        See how your updates are doing on real devices, find the one that broke something, and roll it back.
      </p>

      <Button
        type="button"
        className="focus-ring mt-6 h-10 w-full bg-brand px-5 text-primary-foreground hover:bg-brand/90"
        disabled={!auth.configReady}
        onClick={() => void auth.signIn()}
      >
        {auth.configLoading ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <LogIn className="size-4" aria-hidden="true" />}
        {auth.configLoading ? "Preparing sign-in…" : "Sign in with Google"}
      </Button>

      <div className="mt-4 grid gap-2">
        {auth.localPreview ? <StateNotice tone="warning" message="Local preview: hosted sign-in runs on the Vercel URL." /> : null}
        {auth.configProblem ? <StateNotice tone="error" message={auth.configProblem} /> : null}
        {auth.authError ? <StateNotice tone="error" message={auth.authError} /> : null}
      </div>

      <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
        Prefer the terminal? See the{" "}
        <a href="https://docs.soroq.dev/authentication" className="focus-ring font-medium text-foreground underline underline-offset-4 hover:text-foreground">
          sign-in guide
        </a>
        .
      </p>
    </Frame>
  );
}
