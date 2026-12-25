import { type Patch } from "@/types/console/model";

export type RollbackGuardInput = {
    appId: string;
    appName: string;
    /** The patch id being considered (from the picker or the URL). */
    target: string;
    /** What the operator typed into the confirmation field. */
    confirmation: string;
    /** The open app's patches, as loaded for it. */
    appPatches: Patch[];
    /** Patch health: which patch it was loaded for, and its state. */
    health: { status: "idle" | "loading" | "ready" | "error"; patchId: string };
    signedIn: boolean;
    /** A rollback request is already in flight. */
    submitting: boolean;
};

export type RollbackGuard = {
    armed: boolean;
    /** Why it is not armed; "" when armed. */
    reason: string;
    /** "error" when something is wrong with the choice itself, "info" when a step is simply not done yet. */
    tone: "info" | "error";
    patch: Patch | null;
};
