import { BACK_UP_SEED, FLUTTER } from "@/constants/docs/common";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
    slug: "before-you-begin",
    title: "Before you begin",
    group: "Start",
    order: 2,
    summary: "What your computer needs, and the rules to know before your first store build.",
    metadata: { flutter: FLUTTER, disk: "about 4 GB", ios: "a Mac with Xcode" },
    sections: [
        {
            heading: "What you need",
            anchor: "what-you-need",
            rows: [
                {
                    term: "Computer",
                    detail: "macOS or Linux. iOS builds need a Mac with Xcode. There is no Windows version yet.",
                },
                {
                    term: "Flutter",
                    detail: `Develop on Flutter ${FLUTTER}, so that you test the version Soroq builds with.`,
                },
                {
                    term: "Disk space",
                    detail: "About 4 GB free. `soroq setup` checks this before it downloads.",
                },
                {
                    term: "Account",
                    detail: "A Google account that has been enabled for Soroq. You need it to publish, not to install.",
                },
                {
                    term: "For iOS",
                    detail: "Your Apple signing certificate and the provisioning profile of the app.",
                },
            ],
        },
        {
            heading: "Rules before your first store build",
            anchor: "rules-before-your-first-store-build",
            rows: [
                {
                    term: "New version, new release",
                    detail: "Every store build needs a new `version:` in `pubspec.yaml`. Raise the part before the +.",
                },
                {
                    term: "Same version for patches",
                    detail: "Build a patch with the same `version:` as the store build it fixes.",
                },
                {
                    term: "Upload Soroq's file",
                    detail: "Send the file Soroq built to the store. A rebuild with `flutter build` or Xcode is a different file, and patches will not match it.",
                },
                {
                    term: "Keep .soroq/releases/",
                    detail: "iOS patches and rollbacks are built from the files in it. The whole `.soroq/` directory is ignored by git, so copy it yourself.",
                },
                {
                    term: "Watch the rollout default",
                    detail: "On Android a patch goes to 100% of devices unless you pass a lower `--rollout`. On iOS nothing is published unless you pass `--rollout`.",
                },
            ],
            callouts: [{ tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED }],
        },
    ],
    related: [
        { label: "Getting started", slug: "getting-started" },
        { label: "Installation", slug: "installation" },
        { label: "Security", slug: "security-model" },
    ],
};

export default page;
