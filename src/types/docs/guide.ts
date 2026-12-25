import { type Platform } from "@/types/docs";

export type PlatformState = {
    platform: Platform;
    setPlatform: (p: Platform) => void;
    locked: boolean;
};
