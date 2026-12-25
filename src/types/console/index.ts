import { type ComponentType } from "react";

export type ApiState<T> = {
    status: "idle" | "loading" | "ready" | "error";
    data: T | null;
    error: string | null;
    receivedAt?: string;
};

export type FirebaseConfigResponse = {
    firebase: Record<string, string>;
    provider?: string;
};

export type FirebaseAuthUser = {
    email?: string | null;
    displayName?: string | null;
    photoURL?: string | null;
    getIdToken: () => Promise<string>;
};

export type OperatorProfile = {
    email: string;
    is_admin?: boolean;
    ok: boolean;
};

export type JsonRecord = Record<string, unknown>;

export type GoogleProvider = { setCustomParameters(parameters: Record<string, string>): void };

export type FirebaseAuth = {
    onAuthStateChanged(listener: (user: FirebaseAuthUser | null) => void): () => void;
    getRedirectResult(): Promise<unknown>;
    signInWithPopup(provider: GoogleProvider): Promise<unknown>;
    signInWithRedirect(provider: GoogleProvider): Promise<void>;
    signOut(): Promise<void>;
};

export type FirebaseNamespace = {
    apps: unknown[];
    initializeApp(config: Record<string, string>): unknown;
    auth: { (): FirebaseAuth; GoogleAuthProvider: new () => GoogleProvider };
};

declare global {
    interface Window {
        firebase?: FirebaseNamespace;
    }
}

export type OperatorTab =
    | "overview"
    | "ownership"
    | "developer"
    | "billing"
    | "trust"
    | "patches"
    | "releases"
    | "health"
    | "analytics"
    | "rollback";

export type OperatorTabDefinition = {
    key: OperatorTab;
    label: string;
    icon: ComponentType<{ className?: string }>;
};

export type ConsoleStat = {
    label: string;
    value: string;
    helper: string;
};

export type ConsoleValueRow = {
    label: string;
    value: string;
};
