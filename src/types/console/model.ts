export type Platform = "android" | "ios" | "other";

export type App = {
    id: string;
    name: string;
    owner: string;
    createdAt: number;
};

export type Release = {
    id: string;
    appId: string;
    version: string;
    platform: Platform;
    /** The platform exactly as the server sent it, for display when it is neither Android nor iOS. */
    platformRaw: string;
    runtimeId: string;
    channel: string;
    arch: string;
    toolchainId: string;
    engineRevision: string;
    flutterRevision: string;
    createdAt: number;
};

export type Patch = {
    id: string;
    appId: string;
    releaseId: string;
    runtimeId: string;
    number: number;
    channel: string;
    kind: string;
    rolloutPercent: number;
    rolledBack: boolean;
    createdAt: number;
};
