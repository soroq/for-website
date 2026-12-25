import { type AppDigest } from "@/types/console/shell";

export type StatusBannerProps = {
    digest: AppDigest;
    onOpenDeviceHealth: () => void;
};
