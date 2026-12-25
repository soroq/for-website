import { BACK_UP_SEED } from "@/constants/docs/common";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
    slug: "ios-quickstart",
    title: "iOS guide",
    group: "Guides",
    order: 2,
    platform: "ios",
    summary:
        "Build a signed IPA with Soroq, check a patch before it ships, publish it and roll it back.",
    metadata: { platform: "iOS", requires: "a Mac with Xcode and Apple signing" },
    sections: [
        {
            heading: "1. Prepare the app",
            anchor: "1-prepare-the-app",
            intro: "init writes `soroq.yaml` with iOS patching turned on, adds the `soroq_flutter` package and creates your signing seed. You do not list functions or add Dart code.",
            cwd: "your app",
            commands: ["soroq setup ios\nsoroq init\nsoroq doctor"],
            output: "status: ready",
            callouts: [{ tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED }],
        },
        {
            heading: "2. Build the store release",
            anchor: "2-build-the-store-release",
            intro: "Set a new `version:` in `pubspec.yaml` first. This builds the app, registers it, and writes a signed IPA. Upload that IPA, for example with Transporter. The directory given to `--ipa` must exist.",
            commands: [
                `soroq login
mkdir -p dist
soroq release ios --engine --build \\
  --release-id my_app-1-4-1-ios \\
  --ipa dist/Runner.ipa \\
  --signing-identity "Apple Distribution: Example Co (TEAM123456)" \\
  --provisioning-profile ~/profiles/App_Store.mobileprovision`,
            ],
            rows: [
                {
                    term: "--release-id",
                    detail: "Must be `<name>-<version>-ios`. The name is the last part of the app id, in lower case. The version is the part before the +, with dashes for dots. App id `com.example.my_app` with version `1.4.1+13` gives `my_app-1-4-1-ios`.",
                },
                {
                    term: "--signing-identity",
                    detail: "A name or SHA-1 from: `security find-identity -v -p codesigning`",
                },
                {
                    term: "--extension-profile",
                    detail: "Needed once for each app extension: `<bundle-id>=<profile>`",
                },
            ],
            callouts: [
                {
                    tone: "warning",
                    title: "Keep .soroq/releases/",
                    body: "Every iOS patch and rollback for this build is made from the files saved there. Copy the directory to any other machine that will build patches.",
                },
            ],
        },
        {
            heading: "3. Build the patch without publishing",
            anchor: "3-build-the-patch-without-publishing",
            intro: "Change Dart code only and leave `version:` as it is. Check that the list names every function you changed. If a change cannot be sent as a patch, the command stops with `refused` and the reason.",
            commands: ["soroq patch --platforms=ios"],
            output: "changed patchable (1): package:my_app/main.dart::_HomePageState::build",
        },
        {
            heading: "4. Publish it",
            anchor: "4-publish-it",
            intro: "On iOS a patch is published only when you give `--rollout`, from 1 to 100.",
            commands: ["soroq patch --platforms=ios --rollout 10"],
            output: "rollout_percent: 10",
        },
        {
            heading: "5. Watch and widen",
            anchor: "5-watch-and-widen",
            commands: ["soroq analytics\nsoroq patches promote --patch-id <patch-id>"],
        },
        {
            heading: "6. Roll back",
            anchor: "6-roll-back",
            intro: "Publishes a signed instruction to use no patch. Phones return to the code in the store build at a later launch. Run it with the `version:` of that store build. It needs the signing seed and `.soroq/releases/`.",
            commands: ["soroq rollback ios"],
        },
        {
            heading: "If a patch crashes",
            anchor: "if-a-patch-crashes",
            intro: "When two launches in a row end before the patched app is running normally, the phone stops using that patch by itself and goes back to the last good version. One interrupted launch is tried again.",
        },
        {
            heading: "Obfuscated builds and flavors",
            anchor: "obfuscated-builds-and-flavors",
            intro: "Builds with `--obfuscate` can be patched. A flavor must be declared under `flavors:` in `soroq.yaml`. `soroq rollback ios` has no `--flavor` flag and uses the top-level channel.",
        },
        {
            heading: "App Review",
            anchor: "app-review",
            intro: "Apple decides about each app. Soroq does not claim approval from Apple. Read App Review Guideline 2.5.2 about downloaded code before you ship, and describe your use of patches truthfully if Apple asks.",
        },
    ],
    related: [
        { label: "What a patch can change", slug: "compatibility-limitations" },
        { label: "Security", slug: "security-model" },
        { label: "Troubleshooting", slug: "troubleshooting" },
    ],
};

export default page;
