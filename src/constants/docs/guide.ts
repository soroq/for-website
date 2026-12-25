import { type CalloutTone, type DocEnvVar } from "@/types/docs";
import {
    AlertCircle,
    CheckCircle2,
    FlaskConical,
    Info,
    Layers,
    RotateCcw,
    Smartphone,
} from "lucide-react";

export const READING = "mx-auto w-full max-w-[46rem]";

export const STORE_KEY = "soroq.docs.platform";

export const TONE: Record<
    CalloutTone,
    { bg: string; icon: string; Icon: typeof Info; label: string }
> = {
    note: { bg: "bg-blueprint/[0.08]", icon: "text-blueprint", Icon: Info, label: "Note" },
    warning: {
        bg: "bg-warning/10",
        icon: "text-warning-foreground",
        Icon: AlertCircle,
        label: "Warning",
    },
    experimental: {
        bg: "bg-violet/[0.1]",
        icon: "text-violet",
        Icon: FlaskConical,
        label: "Experimental",
    },
    device: { bg: "bg-coral/[0.08]", icon: "text-coral", Icon: Smartphone, label: "Device only" },
    verified: { bg: "bg-signal/[0.1]", icon: "text-signal", Icon: CheckCircle2, label: "Verified" },
    staged: { bg: "bg-warning/10", icon: "text-warning-foreground", Icon: Layers, label: "Staged" },
    rollback: {
        bg: "bg-destructive/[0.08]",
        icon: "text-destructive",
        Icon: RotateCcw,
        label: "Rollback",
    },
};

export const ORIGIN_LABEL: Record<DocEnvVar["origin"], { text: string; cls: string }> = {
    "you-choose": { text: "you choose", cls: "text-blueprint" },
    generated: { text: "generated", cls: "text-violet" },
    "soroq-returns": { text: "Soroq returns", cls: "text-signal" },
    constant: { text: "constant", cls: "text-muted-foreground" },
};

export const CODE_TERM = /^(soroq( |\.lock)|--|\.soroq|[a-z]+_[a-z_.]+$|channel$|flavors$)/;
