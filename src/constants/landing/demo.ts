import { type Phase } from "@/types/landing/demo";

export const STATES = {
    ready: "Discount missing",
    sending: "Verifying patch…",
    launching: "Relaunching app…",
    patched: "Discount applied",
    reverting: "Restoring store build…",
    restored: "Original total restored",
};

export const TRANSITIONS: Partial<Record<Phase, Phase>> = {
    sending: "launching",
    launching: "patched",
    reverting: "restored",
};
