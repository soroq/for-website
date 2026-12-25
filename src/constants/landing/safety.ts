import { Package, RotateCcw, ShieldCheck } from "lucide-react";

export const features = [
    {
        Icon: Package,
        title: "Start with a store build",
        body: "Publish a release built with Soroq to enable Dart patches.",
    },
    {
        Icon: ShieldCheck,
        title: "Signed patches",
        body: "Each device checks that the patch is signed and matches its build.",
    },
    {
        Icon: RotateCcw,
        title: "Automatic rollback",
        body: "If a patch fails to launch, the app restores the last working version.",
    },
];
