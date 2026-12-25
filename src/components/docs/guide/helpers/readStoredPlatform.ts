import { STORE_KEY } from "@/constants/docs/guide";
import { type Platform } from "@/types/docs";

export function readStoredPlatform(): Platform {
    try {
        const v = window.localStorage.getItem(STORE_KEY);

        return v === "ios" ? "ios" : "android";
    } catch {
        return "android";
    }
}
