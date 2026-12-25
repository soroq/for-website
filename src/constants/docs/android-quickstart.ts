import type { DocPage } from "@/types/docs";

const page: DocPage = {
    slug: "android-quickstart",
    title: "Android guide",
    group: "Guides",
    order: 1,
    platform: "android",
    summary: "Build an Android store release with Soroq, patch it, watch it and roll it back.",
    metadata: { platform: "Android", output: "app bundle or APK" },
    sections: [
        {
            heading: "1. Prepare the app",
            anchor: "1-prepare-the-app",
            intro: "init writes `soroq.yaml`, adds the `soroq_flutter` package and the INTERNET permission, and sets the NDK version if needed. The app id is your `applicationId` unless you pass `--app-id`.",
            cwd: "your app",
            commands: ["soroq setup android\nsoroq init\nsoroq doctor"],
            output: "status: ready",
        },
        {
            heading: "2. Build the store release",
            anchor: "2-build-the-store-release",
            intro: "Set a new `version:` in `pubspec.yaml` first. The command builds an app bundle with your normal Gradle signing and registers it. The path printed after `release_artifact:` is the file to upload to Google Play.",
            commands: ["soroq login\nsoroq release --platforms=android"],
            output: "release_artifact: .soroq/releases/…/app-release.aab",
            callouts: [
                {
                    tone: "note",
                    title: "APK instead of a bundle",
                    body: "Add `--artifact-type apk`.",
                },
                {
                    tone: "warning",
                    title: "Do not rebuild before you upload",
                    body: "A file from `flutter build` is a different build, and patches for this release will not match it.",
                },
            ],
        },
        {
            heading: "3. Publish a patch",
            anchor: "3-publish-a-patch",
            intro: "Start from the source of the store build, change Dart code only, and leave `version:` as it is. Without `--rollout` the patch goes to 100% of devices.",
            commands: ["soroq patch --platforms=android --rollout 10"],
            output: "activation: clients download the patch in the background and activate it on the next clean app start.",
        },
        {
            heading: "4. Watch and widen",
            anchor: "4-watch-and-widen",
            intro: "The patch id is in the output of step 3 and in the list.",
            commands: [
                "soroq analytics",
                "soroq patches list --app-id com.example.my_app\nsoroq patches rollout --patch-id <patch-id> --percent 50\nsoroq patches promote --patch-id <patch-id>",
            ],
        },
        {
            heading: "5. Roll back",
            anchor: "5-roll-back",
            intro: "Marks the newest patch of the last Android release as rolled back. Devices learn this at their next update check.",
            commands: ["soroq rollback android --verify"],
            output: "rolled_back: yes",
        },
        {
            heading: "Flavors and build flags",
            anchor: "flavors-and-build-flags",
            intro: "Flavors work with the commands for one platform. Give extra Flutter flags after --. Use the same form for a release and its patches: the two forms name the release differently.",
            commands: [
                "soroq release android --flavor prod -- --dart-define-from-file=prod.json\nsoroq patch android --flavor prod --rollout 10",
            ],
            callouts: [
                {
                    tone: "note",
                    title: "dart-define values",
                    body: "A patch uses the `--dart-define` values its release was built with, so you do not repeat them.",
                },
            ],
        },
        {
            heading: "If a patch crashes",
            anchor: "if-a-patch-crashes",
            intro: "When a new patch crashes at its first start, the phone goes back to the last good version by itself. A patch that has already worked on that phone is removed after its second crash in a row.",
            callouts: [
                {
                    tone: "warning",
                    title: "Older store builds",
                    body: "Only patch store builds that contain `soroq_flutter` 0.3.5 or newer. Older ones count a start in the background as a crash and drop a healthy patch.",
                },
            ],
        },
    ],
    related: [
        { label: "What a patch can change", slug: "compatibility-limitations" },
        { label: "soroq.yaml", slug: "soroq-yaml-reference" },
        { label: "Troubleshooting", slug: "troubleshooting" },
    ],
};

export default page;
