import { ArrowRight, Loader2 } from "lucide-react";
import { EntryPage } from "@/shared/EntryPage";
import { siteLinks } from "@/shared/siteLinks";
import { StateNotice } from "@/operator/components/ConsolePrimitives";
import type { OperatorAuth } from "../useOperatorAuth";

export function CheckingSession() {
  return (
    <EntryPage area="Console">
      <h1>Soroq Console</h1>
      <p role="status" className="lead flex items-center gap-2">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Checking your session…
      </p>
    </EntryPage>
  );
}

export function SignInScreen({ auth }: { auth: OperatorAuth }) {
  return (
    <EntryPage area="Console">
      <h1>Sign in to Soroq</h1>
      <p className="lead">
        Track Flutter releases, see how patches perform on devices, and roll back a fix if you need to.
      </p>
      <button
        type="button"
        className="focus-ring ink-button sign-in"
        disabled={!auth.configReady}
        onClick={() => void auth.signIn()}
      >
        {auth.configLoading ? "Preparing sign-in…" : "Sign in with Google"}
        {auth.configLoading ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight size={17} />}
      </button>
      <div className="grid gap-2 empty:hidden mt-5">
        {auth.localPreview && (
          <StateNotice tone="warning" message="Sign-in is unavailable in this local preview." />
        )}
        {auth.configProblem && <StateNotice tone="error" message={auth.configProblem} />}
        {auth.authError && <StateNotice tone="error" message={auth.authError} />}
      </div>
      <p className="entry-help">
        Using the CLI?{" "}
        <a href={siteLinks.guide("authentication")} className="focus-ring">
          Read the sign-in guide
        </a>
      </p>
    </EntryPage>
  );
}
