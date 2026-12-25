export const FAILURE_CLASS_TITLES: Record<string, string> = {
    crash_before_first_frame: "Crashed before first frame (rolled back on device)",
    crash_after_launch: "Crashed after launch",
    anr_after_launch: "Froze after launch (ANR)",
    signature_refused: "Refused: signature",
    hash_mismatch: "Refused: corrupt download",
    activation_failed: "Could not activate",
    patch_rejected: "Refused: invalid patch",
    patch_missing: "Patch missing on device",
    launch_failed: "Launch failed",
    unspecified: "Failed (no reason reported)",
};
