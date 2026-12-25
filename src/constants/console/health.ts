import { type Health } from "@/types/console/health";

export const HEALTH: Record<Health, { label: string; block: string; dot: string; text: string }> = {
    failing: {
        label: "Failing on devices",
        block: "bg-[#c0392b] text-white border-[#c0392b]",
        dot: "bg-[#c0392b]",
        text: "text-destructive",
    },
    healthy: {
        label: "Healthy",
        block: "bg-brand text-primary-foreground border-brand",
        dot: "bg-[var(--status-dot)]",
        text: "text-signal",
    },
    silent: {
        label: "No reports yet",
        block: "bg-secondary text-muted-foreground border-[#dcdce0]",
        dot: "bg-[#c4c4ca]",
        text: "text-muted-foreground",
    },
    rolledBack: {
        label: "Rolled back",
        block: "bg-card text-muted-foreground border-[#c4c4ca] border-dashed line-through",
        dot: "bg-card border border-[#9a9aa1]",
        text: "text-muted-foreground",
    },
};

export const REASON_EXPLAINED: Record<string, string> = {
    crash_before_first_frame:
        "The patched app died before it could show anything. Those devices went back to their last good code on their own.",
    crash_after_launch:
        "The patched app ran, then crashed. The patch stays active on those devices (Android 11+ reports this).",
    anr_after_launch:
        "The patched app ran, then stopped responding. The patch stays active on those devices.",
    signature_refused:
        "The device rejected the download because it was not signed by a key the app trusts. It never ran.",
    hash_mismatch:
        "The download did not match what was published (corrupt or tampered). It never ran.",
    activation_failed: "The patch was downloaded but could not be switched on.",
    patch_rejected: "The device refused the patch as invalid for this app build.",
    patch_missing: "The patch was scheduled but missing on the device at launch.",
    launch_failed: "The app reported the launch as failed.",
    unspecified: "Reported by an older app build that does not send a reason.",
};
