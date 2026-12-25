import type { Platform } from "@/types/console/model";
import { type PatchRow, type Status } from "@/types/console/patches";
import type { Dispatch, SetStateAction } from "react";

export type PatchFiltersProps = {
    version: string;
    setFilter: <T>(set: (value: T) => void) => (value: T) => void;
    setVersion: Dispatch<SetStateAction<string>>;
    versionLabels: string[];
    platforms: Platform[];
    platform: string;
    setPlatform: Dispatch<SetStateAction<string>>;
    status: Status;
    setStatus: Dispatch<SetStateAction<Status>>;
    channels: string[];
    channel: string;
    setChannel: Dispatch<SetStateAction<string>>;
    filtered: boolean;
    setLimit: Dispatch<SetStateAction<number>>;
    shown: PatchRow[];
    rows: PatchRow[];
};
