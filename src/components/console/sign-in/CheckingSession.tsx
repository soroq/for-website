import { EntryPage } from "@/components/shared/entry";
import { Loader2 } from "lucide-react";

export function CheckingSession() {
    return (
        <EntryPage area="Console">
            <h1>Soroq Console</h1>
            <p
                role="status"
                className="lead flex items-center gap-2"
            >
                <Loader2
                    className="size-4 animate-spin"
                    aria-hidden="true"
                />{" "}
                Checking your session…
            </p>
        </EntryPage>
    );
}
