import { FIREBASE_SCRIPTS } from "@/constants/firebase";
import type { FirebaseAuth, FirebaseNamespace } from "@/types/console";
import { fetchFirebaseConfig } from "./console";

const scriptLoads = new Map<string, Promise<void>>();

function loadScript({ src, integrity }: { src: string; integrity: string }): Promise<void> {
    const existing = scriptLoads.get(src);

    if (existing) {
        return existing;
    }

    const promise = new Promise<void>((resolve, reject) => {
        const current = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);

        if (current?.dataset.ready === "true") {
            resolve();

            return;
        }

        const script = current || document.createElement("script");
        script.integrity = integrity;
        script.crossOrigin = "anonymous";
        script.src = src;
        script.async = true;

        script.onload = () => {
            script.dataset.ready = "true";
            resolve();
        };

        script.onerror = () => {
            scriptLoads.delete(src);
            script.remove();
            reject(new Error(`Could not load ${src}`));
        };

        if (!current) {
            document.head.appendChild(script);
        }
    });

    scriptLoads.set(src, promise);

    return promise;
}

export async function loadFirebase(): Promise<FirebaseNamespace> {
    for (const script of FIREBASE_SCRIPTS) {
        await loadScript(script);
    }

    if (!window.firebase) {
        throw new Error("Firebase browser SDK did not initialize.");
    }

    return window.firebase;
}

let authPromise: Promise<FirebaseAuth> | null = null;

async function initAuth(): Promise<FirebaseAuth> {
    const config = await fetchFirebaseConfig();
    const firebase = await loadFirebase();

    if (!firebase.apps?.length) {
        firebase.initializeApp(config.firebase);
    }

    return firebase.auth();
}

export function getFirebaseAuth(): Promise<FirebaseAuth> {
    if (!authPromise) {
        authPromise = initAuth().catch((err: unknown) => {
            authPromise = null;
            throw err;
        });
    }

    return authPromise;
}

export async function signInWithGoogle(choose = false): Promise<void> {
    const firebase = await loadFirebase();
    const auth = firebase.auth();
    const provider = new firebase.auth.GoogleAuthProvider();
    if (choose) provider.setCustomParameters({ prompt: "select_account" });

    try {
        await auth.signInWithPopup(provider);
    } catch (error) {
        // Popups can be blocked (e.g. Safari / embedded contexts); fall back to redirect.
        const code = (error as { code?: string })?.code || "";

        if (code.includes("popup")) {
            await auth.signInWithRedirect(provider);

            return;
        }

        throw error;
    }
}

export async function signOut(): Promise<void> {
    const auth = await getFirebaseAuth();
    await auth.signOut();
}
