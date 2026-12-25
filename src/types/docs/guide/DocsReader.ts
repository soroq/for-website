import { type Platform } from "@/types/docs";
import { type ReactNode } from "react";

export type DocsReaderProps = {
    navigation: ReactNode;
    lockPlatform?: Platform;
    toc?: { heading: string; anchor: string }[];
    children: ReactNode;
};
