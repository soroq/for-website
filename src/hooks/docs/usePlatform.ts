import { PlatformContext } from "@/context/docs";
import { type PlatformState } from "@/types/docs/guide";
import { useContext } from "react";

export function usePlatform(): PlatformState {
    const ctx = useContext(PlatformContext);
    if (!ctx) throw new Error("usePlatform used outside DocsShell");

    return ctx;
}
