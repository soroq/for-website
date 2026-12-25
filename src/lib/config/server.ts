import type { ServiceAccount } from "firebase-admin/app";
import { PRODUCT } from "./product";

export function optional(key: string, fallback = "") {
    return process.env[key]?.trim() || fallback;
}

function required(key: string) {
    const value = optional(key);
    if (!value) throw new Error("Missing server configuration: " + key);

    return value;
}

function emails(key: string) {
    return optional(key)
        .toLowerCase()
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);
}

export const access = () => ({
    allowed: emails("SOROQ_OPERATOR_ALLOWED_EMAILS"),
    admins: emails("SOROQ_OPERATOR_ADMIN_EMAILS"),
});

export const backend = () => ({
    url: optional("SOROQ_CONTROL_PLANE_BASE_URL", PRODUCT.apiBaseUrl),
    token: optional("SOROQ_CONTROL_PLANE_OPERATOR_TOKEN", optional("SOROQ_OPERATOR_TOKEN")),
});

export function firebaseConfig() {
    return {
        apiKey: required("FIREBASE_API_KEY"),
        authDomain: required("FIREBASE_AUTH_DOMAIN"),
        projectId: required("FIREBASE_PROJECT_ID"),
        appId: required("FIREBASE_APP_ID"),
        storageBucket: optional("FIREBASE_STORAGE_BUCKET") || undefined,
        messagingSenderId: optional("FIREBASE_MESSAGING_SENDER_ID") || undefined,
        measurementId: optional("FIREBASE_MEASUREMENT_ID") || undefined,
    };
}

export function credentials() {
    const raw = optional("FIREBASE_SERVICE_ACCOUNT_JSON");
    const encoded = optional("FIREBASE_SERVICE_ACCOUNT_JSON_BASE64");
    if (raw || encoded)
        return JSON.parse(raw || Buffer.from(encoded, "base64").toString()) as ServiceAccount;

    return {
        projectId: required("FIREBASE_PROJECT_ID"),
        clientEmail: required("FIREBASE_CLIENT_EMAIL"),
        privateKey: required("FIREBASE_PRIVATE_KEY").replace(/\\n/g, "\n"),
    };
}

export const hostedUrl = () => optional("SOROQ_HOSTED_SURFACE_URL", PRODUCT.hostedLoginUrl);

export const domains = () => ({
    marketing: optional("SOROQ_MARKETING_URL", PRODUCT.hostedLoginUrl),
    console: optional("SOROQ_CONSOLE_URL", PRODUCT.consoleUrl.slice(0, -1)),
    api: optional("SOROQ_API_URL", PRODUCT.apiBaseUrl),
    docs: optional("SOROQ_DOCS_URL", PRODUCT.docsUrl.slice(0, -1)),
    dns_status: "pending_domain_connection",
});
