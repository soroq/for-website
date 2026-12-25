import { BACK_UP_SEED, FLUTTER } from "@/constants/docs/common";
import { installCommand, PRODUCT } from "@/lib/config/product";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
    slug: "getting-started",
    title: "Getting started",
    group: "Start",
    order: 3,
    summary: "From a normal Flutter app to a published patch, on Android and iOS.",
    metadata: { flutter: FLUTTER, cli: PRODUCT.cliVersion, runs_on: "macOS or Linux" },
    sections: [
        {
            heading: "1. Install the CLI",
            anchor: "1-install-the-cli",
            intro: "Downloads the release for your computer, checks it, and puts soroq in `~/.soroq/bin`. Add the PATH line to your shell profile to keep it.",
            commands: [installCommand],
            output: `soroq ${PRODUCT.cliVersion}`,
        },
        {
            heading: "2. Install the build tools",
            anchor: "2-install-the-build-tools",
            intro: "Downloads what Soroq needs to build your app. Name one platform to install only that one: `soroq setup android` or `soroq setup ios`.",
            commands: ["soroq setup --platforms=android,ios"],
            callouts: [
                {
                    tone: "note",
                    title: "Download size",
                    body: "About 730 MB for the part both platforms share, 175 MB for Android and 26 MB for iOS. A dropped connection continues from where it stopped.",
                },
            ],
        },
        {
            heading: "3. Sign in",
            anchor: "3-sign-in",
            intro: "Opens your browser. Sign in with Google, then confirm.",
            commands: ["soroq login\nsoroq whoami"],
        },
        {
            heading: "4. Add Soroq to your app",
            anchor: "4-add-soroq-to-your-app",
            intro: "Writes `soroq.yaml`, adds the `soroq_flutter` package, and creates your signing seed. You do not add any Dart code. `soroq doctor` lists what is ready and what to fix.",
            cwd: "your app",
            commands: ["soroq init\nsoroq doctor"],
            output: "status: ready",
            callouts: [{ tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED }],
        },
        {
            heading: "5. Build the store release",
            anchor: "5-build-the-store-release",
            intro: "First set a new `version:` in `pubspec.yaml`. Then build. Upload the file Soroq made to the store, not a rebuild of it. The iOS command here leaves the app unsigned; the iOS guide shows how to get a signed IPA.",
            codeTabs: [
                {
                    platform: "android",
                    label: "Android",
                    code: "soroq release --platforms=android",
                },
                { platform: "ios", label: "iOS", code: "soroq release --platforms=ios" },
            ],
        },
        {
            heading: "6. Publish a patch",
            anchor: "6-publish-a-patch",
            intro: "Fix the Dart code and leave `version:` as it is. This publishes the fix to 10% of devices. Each phone downloads it while the app runs and starts it at the next launch.",
            codeTabs: [
                {
                    platform: "android",
                    label: "Android",
                    code: "soroq patch --platforms=android --rollout 10",
                },
                { platform: "ios", label: "iOS", code: "soroq patch --platforms=ios --rollout 10" },
            ],
        },
        {
            heading: "7. Watch it, then go wider or go back",
            anchor: "7-watch-it-then-go-wider-or-go-back",
            intro: "analytics shows how many devices started the patch and how many failed. promote sends it to everyone. rollback returns devices to the store build.",
            commands: [
                "soroq analytics\nsoroq patches promote --patch-id <patch-id>",
                "soroq rollback android\nsoroq rollback ios",
            ],
        },
    ],
    related: [
        { label: "Android guide", slug: "android-quickstart" },
        { label: "iOS guide", slug: "ios-quickstart" },
        { label: "What a patch can change", slug: "compatibility-limitations" },
    ],
};

export default page;
