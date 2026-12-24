// Soroq documentation content registry: the single source of truth for the
// docs system. PURE DATA (no JSX, no React) so scripts/gen-search-index.mjs can
// transpile and walk it at build time. All version-bearing strings come from
// PRODUCT so the content guard stays green and nothing drifts.
//
// The facts here follow docs/cli-quickstart.md, docs/STATE.md and
// docs/ios-production-boundary.md of the engine repository.

import { PRODUCT } from "@/lib/productConstants";
import type { DocPage, NavGroup } from "./types";

const API = PRODUCT.apiBaseUrl;
const FLUTTER = PRODUCT.flutterVersion;

// Public installer + PATH + version check. One canonical block reused across
// pages so the install story never diverges.
export const installCommand = `${PRODUCT.installCommand}
export PATH="$HOME/.soroq/bin:$PATH"
soroq version`;

// slug(heading) -> stable, deep-linkable anchor.
export function anchorFor(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Nav groups, in sidebar order.
export const NAV_GROUPS: NavGroup[] = [
  { label: "Start", order: 1 },
  { label: "Guides", order: 2 },
  { label: "Reference", order: 3 },
];

const BACK_UP_SEED =
  "Copy `.soroq/manifest_signing_key.seed` into a password manager or a secret store now. It signs your iOS patches and rollbacks, it exists only on this machine, and Soroq has no copy. Without it you can no longer patch or roll back the iOS builds you have already shipped. Never commit it.";

const pages: DocPage[] = [
  // ---------------------------------------------------------------- what-is-soroq
  {
    slug: "what-is-soroq",
    title: "What is Soroq",
    group: "Start",
    order: 1,
    summary:
      "Soroq sends Dart code fixes to a Flutter app that is already installed, on Android and iOS, without a new store release.",
    metadata: { audience: "Flutter teams", platforms: "Android and iOS" },
    sections: [
      {
        heading: "How it works",
        anchor: "how-it-works",
        intro:
          "You build your store release with the Soroq CLI. When you find a bug, you fix the Dart code and publish a patch. The CLI compares the fix with the exact store build and sends only the difference. Each phone downloads the patch while the app runs and starts it at the next launch.",
        rows: [
          { term: "Release", detail: "The build you upload to the store, made by `soroq release`. Every patch belongs to one release." },
          { term: "Patch", detail: "A Dart code change for one release. You choose the percentage of devices that get it." },
          { term: "Rollback", detail: "Sends devices back to the code in the store build at a later launch." },
          { term: "Channel", detail: "A name such as stable or beta. A build only takes patches from its own channel." },
        ],
      },
      {
        heading: "What you install",
        anchor: "what-you-install",
        rows: [
          { term: "soroq", detail: "The command-line tool. It builds releases and patches, publishes them, and shows how they are doing." },
          { term: "Build tools", detail: `The Soroq build of Flutter ${FLUTTER} and one engine for each platform. soroq setup downloads and checks them. Your own Flutter SDK is not touched.` },
          { term: "soroq_flutter", detail: "The package inside your app that checks for patches, verifies them and starts them. You write no Dart code for it." },
          { term: "Console", detail: "The website where you see releases, patches and device reports." },
        ],
      },
      {
        heading: "What a patch cannot do",
        anchor: "what-a-patch-cannot-do",
        intro:
          "A patch carries Dart code only. Native code, plugins with native code, images, fonts and a new Flutter version need a store release. The full list is on the page about what a patch can change.",
      },
    ],
    related: [
      { label: "Before you begin", slug: "before-you-begin" },
      { label: "Getting started", slug: "getting-started" },
      { label: "What a patch can change", slug: "compatibility-limitations" },
    ],
  },

  // ---------------------------------------------------------------- before-you-begin
  {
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
          { term: "Computer", detail: "macOS or Linux. iOS builds need a Mac with Xcode. There is no Windows version yet." },
          { term: "Flutter", detail: `Develop on Flutter ${FLUTTER}, so that you test the version Soroq builds with.` },
          { term: "Disk space", detail: "About 4 GB free. `soroq setup` checks this before it downloads." },
          { term: "Account", detail: "A Google account that has been enabled for Soroq. You need it to publish, not to install." },
          { term: "For iOS", detail: "Your Apple signing certificate and the provisioning profile of the app." },
        ],
      },
      {
        heading: "Rules before your first store build",
        anchor: "rules-before-your-first-store-build",
        rows: [
          { term: "New version, new release", detail: "Every store build needs a new `version:` in `pubspec.yaml`. Raise the part before the +." },
          { term: "Same version for patches", detail: "Build a patch with the same `version:` as the store build it fixes." },
          { term: "Upload Soroq's file", detail: "Send the file Soroq built to the store. A rebuild with `flutter build` or Xcode is a different file, and patches will not match it." },
          { term: "Keep .soroq/releases/", detail: "iOS patches and rollbacks are built from the files in it. The whole `.soroq/` directory is ignored by git, so copy it yourself." },
          { term: "Watch the rollout default", detail: "On Android a patch goes to 100% of devices unless you pass a lower `--rollout`. On iOS nothing is published unless you pass `--rollout`." },
        ],
        callouts: [{ tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED }],
      },
    ],
    related: [
      { label: "Getting started", slug: "getting-started" },
      { label: "Installation", slug: "installation" },
      { label: "Security", slug: "security-model" },
    ],
  },

  // ---------------------------------------------------------------- getting-started
  {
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
        intro:
          "Downloads the release for your computer, checks it, and puts soroq in `~/.soroq/bin`. Add the PATH line to your shell profile to keep it.",
        commands: [installCommand],
        output: `soroq ${PRODUCT.cliVersion}`,
      },
      {
        heading: "2. Install the build tools",
        anchor: "2-install-the-build-tools",
        intro:
          "Downloads what Soroq needs to build your app. Name one platform to install only that one: `soroq setup android` or `soroq setup ios`.",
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
        intro:
          "Writes `soroq.yaml`, adds the `soroq_flutter` package, and creates your signing seed. You do not add any Dart code. `soroq doctor` lists what is ready and what to fix.",
        cwd: "your app",
        commands: ["soroq init\nsoroq doctor"],
        output: "status: ready",
        callouts: [{ tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED }],
      },
      {
        heading: "5. Build the store release",
        anchor: "5-build-the-store-release",
        intro:
          "First set a new `version:` in `pubspec.yaml`. Then build. Upload the file Soroq made to the store, not a rebuild of it. The iOS command here leaves the app unsigned; the iOS guide shows how to get a signed IPA.",
        codeTabs: [
          { platform: "android", label: "Android", code: "soroq release --platforms=android" },
          { platform: "ios", label: "iOS", code: "soroq release --platforms=ios" },
        ],
      },
      {
        heading: "6. Publish a patch",
        anchor: "6-publish-a-patch",
        intro:
          "Fix the Dart code and leave `version:` as it is. This publishes the fix to 10% of devices. Each phone downloads it while the app runs and starts it at the next launch.",
        codeTabs: [
          { platform: "android", label: "Android", code: "soroq patch --platforms=android --rollout 10" },
          { platform: "ios", label: "iOS", code: "soroq patch --platforms=ios --rollout 10" },
        ],
      },
      {
        heading: "7. Watch it, then go wider or go back",
        anchor: "7-watch-it-then-go-wider-or-go-back",
        intro:
          "analytics shows how many devices started the patch and how many failed. promote sends it to everyone. rollback returns devices to the store build.",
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
  },

  // ---------------------------------------------------------------- installation
  {
    slug: "installation",
    title: "Installation",
    group: "Start",
    order: 4,
    summary: "Install, update and remove the CLI and the build tools.",
    metadata: { cli: PRODUCT.cliVersion, platforms: "macOS and Linux", flutter: FLUTTER },
    sections: [
      {
        heading: "Install the CLI",
        anchor: "install-the-cli",
        intro:
          "The installer checks the SHA-256 of the download and installs soroq and `soroqctl` into `~/.soroq/bin`. Set `SOROQ_INSTALL_DIR` first to use another directory.",
        commands: [installCommand],
        output: `soroq ${PRODUCT.cliVersion}`,
      },
      {
        heading: "Install the build tools",
        anchor: "install-the-build-tools",
        intro:
          "The command reads a signed list and picks the matching parts, so there are no build ids to copy. Every archive is checked against its signed size and SHA-256 before it is unpacked. You do not need to be signed in.",
        commands: ["soroq setup --platforms=android,ios"],
        rows: [
          { term: "Soroq Flutter SDK, both platforms", detail: "About 730 MB to download, 2.4 GB on disk, in `~/.soroq/frontends/`" },
          { term: "Android engine", detail: "About 175 MB to download, 600 MB on disk, in `~/.soroq/toolchains/`" },
          { term: "iOS engine", detail: "About 26 MB to download, 72 MB on disk, in `~/.soroq/toolchains/`" },
        ],
        callouts: [
          {
            tone: "note",
            title: "If it is interrupted",
            body: "Run the command again. Nothing half-installed is used, and finished parts are not downloaded again.",
          },
        ],
      },
      {
        heading: "Choose a Flutter version",
        anchor: "choose-a-flutter-version",
        intro:
          "Optional, and only before your first release. The first command lists the versions Soroq supports. The second writes your choice into `soroq.lock`. Do not run it between a store build and its patches.",
        commands: [`soroq flutter versions list\nsoroq flutter use ${FLUTTER}`],
      },
      {
        heading: "Update, clean up, remove",
        anchor: "update-clean-up-remove",
        rows: [
          { term: "soroq update", detail: "Installs the newest CLI. Add `--check` to only look." },
          { term: "soroq cache list", detail: "Shows installed build tools with their sizes." },
          { term: "soroq cache clean", detail: "Lists the versions nothing uses. Add `--delete` to remove them." },
          { term: "soroq uninstall --yes", detail: "Removes `~/.soroq` and the CLI." },
        ],
      },
    ],
    related: [
      { label: "Getting started", slug: "getting-started" },
      { label: "CLI commands", slug: "cli" },
      { label: "Troubleshooting", slug: "troubleshooting" },
    ],
  },

  // ---------------------------------------------------------------- authentication
  {
    slug: "authentication",
    title: "Sign in and CI",
    group: "Start",
    order: 5,
    summary: "How soroq login works, where the token is kept, and how a CI job signs in.",
    metadata: { sign_in: "Google", api: API },
    sections: [
      {
        heading: "Sign in on your computer",
        anchor: "sign-in-on-your-computer",
        intro:
          "Opens soroq.dev in your browser. Sign in with the Google account that was enabled for Soroq and confirm. You need this to publish and to read reports. Installing, `soroq init` and `soroq doctor` work without it.",
        commands: ["soroq login\nsoroq whoami\nsoroq logout"],
        rows: [
          { term: "On macOS", detail: "The token is kept in the Keychain." },
          { term: "Elsewhere", detail: "The token is kept in `~/.soroq/config.json`, readable only by you." },
          { term: "Over SSH", detail: "`soroq login --no-open` prints the address instead of opening a browser." },
          { term: "Sign out", detail: "`soroq logout` cancels the token and removes it from this computer." },
        ],
      },
      {
        heading: "Sign in from CI",
        anchor: "sign-in-from-ci",
        intro: "A CI job signs in with two environment variables. When the token is set, the CLI uses it instead of a stored login.",
        env: [
          { name: "SOROQ_OPERATOR_TOKEN", example: "<token>", origin: "soroq-returns", note: "A Soroq token. Store it as a masked secret." },
          { name: "SOROQ_OPERATOR_EMAIL", example: "you@example.com", origin: "you-choose", note: "The account email the token belongs to." },
        ],
        callouts: [
          {
            tone: "warning",
            title: "Treat the token like a password",
            body: "It is not limited to one app or to reading. Anyone who holds it can publish and roll back patches for every app the account can reach, until it is cancelled.",
          },
        ],
      },
      {
        heading: "Files an iOS CI job needs",
        anchor: "files-an-ios-ci-job-needs",
        rows: [
          { term: ".soroq/manifest_signing_key.seed", detail: "For every iOS release, patch and rollback. Write it from a masked secret before the first soroq command, with file mode 600. If it is missing, a release or patch creates a new one without asking, and builds already shipped refuse it." },
          { term: ".soroq/releases/", detail: "From the machine that built the store release, for every iOS patch and rollback." },
        ],
      },
    ],
    related: [
      { label: "Security", slug: "security-model" },
      { label: "Troubleshooting", slug: "troubleshooting" },
    ],
  },

  // ---------------------------------------------------------------- android-quickstart
  {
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
        intro:
          "init writes `soroq.yaml`, adds the `soroq_flutter` package and the INTERNET permission, and sets the NDK version if needed. The app id is your `applicationId` unless you pass `--app-id`.",
        cwd: "your app",
        commands: ["soroq setup android\nsoroq init\nsoroq doctor"],
        output: "status: ready",
      },
      {
        heading: "2. Build the store release",
        anchor: "2-build-the-store-release",
        intro:
          "Set a new `version:` in `pubspec.yaml` first. The command builds an app bundle with your normal Gradle signing and registers it. The path printed after `release_artifact:` is the file to upload to Google Play.",
        commands: ["soroq login\nsoroq release --platforms=android"],
        output: "release_artifact: .soroq/releases/…/app-release.aab",
        callouts: [
          { tone: "note", title: "APK instead of a bundle", body: "Add `--artifact-type apk`." },
          { tone: "warning", title: "Do not rebuild before you upload", body: "A file from `flutter build` is a different build, and patches for this release will not match it." },
        ],
      },
      {
        heading: "3. Publish a patch",
        anchor: "3-publish-a-patch",
        intro:
          "Start from the source of the store build, change Dart code only, and leave `version:` as it is. Without `--rollout` the patch goes to 100% of devices.",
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
        intro:
          "Marks the newest patch of the last Android release as rolled back. Devices learn this at their next update check.",
        commands: ["soroq rollback android --verify"],
        output: "rolled_back: yes",
      },
      {
        heading: "Flavors and build flags",
        anchor: "flavors-and-build-flags",
        intro:
          "Flavors work with the commands for one platform. Give extra Flutter flags after --. Use the same form for a release and its patches: the two forms name the release differently.",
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
        intro:
          "When a new patch crashes at its first start, the phone goes back to the last good version by itself. A patch that has already worked on that phone is removed after its second crash in a row.",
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
  },

  // ---------------------------------------------------------------- ios-quickstart
  {
    slug: "ios-quickstart",
    title: "iOS guide",
    group: "Guides",
    order: 2,
    platform: "ios",
    summary: "Build a signed IPA with Soroq, check a patch before it ships, publish it and roll it back.",
    metadata: { platform: "iOS", requires: "a Mac with Xcode and Apple signing" },
    sections: [
      {
        heading: "1. Prepare the app",
        anchor: "1-prepare-the-app",
        intro:
          "init writes `soroq.yaml` with iOS patching turned on, adds the `soroq_flutter` package and creates your signing seed. You do not list functions or add Dart code.",
        cwd: "your app",
        commands: ["soroq setup ios\nsoroq init\nsoroq doctor"],
        output: "status: ready",
        callouts: [{ tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED }],
      },
      {
        heading: "2. Build the store release",
        anchor: "2-build-the-store-release",
        intro:
          "Set a new `version:` in `pubspec.yaml` first. This builds the app, registers it, and writes a signed IPA. Upload that IPA, for example with Transporter. The directory given to `--ipa` must exist.",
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
          { term: "--release-id", detail: "Must be `<name>-<version>-ios`. The name is the last part of the app id, in lower case. The version is the part before the +, with dashes for dots. App id `com.example.my_app` with version `1.4.1+13` gives `my_app-1-4-1-ios`." },
          { term: "--signing-identity", detail: "A name or SHA-1 from: `security find-identity -v -p codesigning`" },
          { term: "--extension-profile", detail: "Needed once for each app extension: `<bundle-id>=<profile>`" },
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
        intro:
          "Change Dart code only and leave `version:` as it is. Check that the list names every function you changed. If a change cannot be sent as a patch, the command stops with `refused` and the reason.",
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
        intro:
          "Publishes a signed instruction to use no patch. Phones return to the code in the store build at a later launch. Run it with the `version:` of that store build. It needs the signing seed and `.soroq/releases/`.",
        commands: ["soroq rollback ios"],
      },
      {
        heading: "If a patch crashes",
        anchor: "if-a-patch-crashes",
        intro:
          "When two launches in a row end before the patched app is running normally, the phone stops using that patch by itself and goes back to the last good version. One interrupted launch is tried again.",
      },
      {
        heading: "Obfuscated builds and flavors",
        anchor: "obfuscated-builds-and-flavors",
        intro:
          "Builds with `--obfuscate` can be patched. A flavor must be declared under `flavors:` in `soroq.yaml`. `soroq rollback ios` has no `--flavor` flag and uses the top-level channel.",
      },
      {
        heading: "App Review",
        anchor: "app-review",
        intro:
          "Apple decides about each app. Soroq does not claim approval from Apple. Read App Review Guideline 2.5.2 about downloaded code before you ship, and describe your use of patches truthfully if Apple asks.",
      },
    ],
    related: [
      { label: "What a patch can change", slug: "compatibility-limitations" },
      { label: "Security", slug: "security-model" },
      { label: "Troubleshooting", slug: "troubleshooting" },
    ],
  },

  // ---------------------------------------------------------------- cli
  {
    slug: "cli",
    title: "CLI commands",
    group: "Reference",
    order: 1,
    summary: "Every command of the soroq tool. Add --help to any of them to see its flags.",
    metadata: { version: PRODUCT.cliVersion, platforms: "macOS and Linux" },
    sections: [
      {
        heading: "Set up",
        anchor: "set-up",
        rows: [
          { term: "soroq init", detail: "Add Soroq to a Flutter app. `--dry-run` shows the changes without writing them." },
          { term: "soroq setup", detail: "Install the build tools: `soroq setup android`, `soroq setup ios`, or `--platforms=android,ios`." },
          { term: "soroq login", detail: "Sign in through your browser." },
          { term: "soroq doctor", detail: "Check whether the project is ready, and say what to fix." },
        ],
      },
      {
        heading: "Ship updates",
        anchor: "ship-updates",
        rows: [
          { term: "soroq release", detail: "Build and register a store release." },
          { term: "soroq patch", detail: "Build and publish a code update for a release." },
          { term: "soroq patches", detail: "List your updates, check one, change its rollout or its track: list, status, health, rollout, promote, set-track." },
          { term: "soroq rollback", detail: "Return users to the store build or the version before." },
          { term: "soroq analytics", detail: "See how many devices started each patch, how many failed and why." },
          { term: "soroq preview", detail: "Show what is published for a platform." },
        ],
      },
      {
        heading: "Look around",
        anchor: "look-around",
        rows: [
          { term: "soroq status", detail: "Show the local and the remote state of this project." },
          { term: "soroq whoami", detail: "Show who you are signed in as." },
          { term: "soroq inspect", detail: "Show the Soroq data inside a built app file." },
          { term: "soroq app", detail: "List or manage your apps: create, list, status, delete." },
        ],
      },
      {
        heading: "Manage the tools",
        anchor: "manage-the-tools",
        rows: [
          { term: "soroq flutter", detail: "Choose a supported Flutter version with `soroq flutter versions list` and `soroq flutter use <version>`." },
          { term: "soroq toolchain", detail: "Install, list or check engines." },
          { term: "soroq frontend", detail: "Install, list or check the Soroq Flutter SDK." },
          { term: "soroq cache", detail: "List or remove installed build tools." },
          { term: "soroq update", detail: "Update the CLI." },
          { term: "soroq support-bundle", detail: "Collect information to send for help, with secrets removed." },
          { term: "soroq logout", detail: "Sign out." },
          { term: "soroq uninstall", detail: "Remove `~/.soroq` and the CLI. Needs `--yes`." },
        ],
      },
      {
        heading: "Flutter build flags",
        anchor: "flutter-build-flags",
        intro:
          "Give extra Flutter flags after --. A patch uses the `--dart-define` values of its release. To change one in a patch, give all of the app's values again on `soroq patch android` or `soroq patch ios --engine`.",
        commands: [
          "soroq release android -- --dart-define-from-file=prod.json\nsoroq release ios --engine --build -- --dart-define-from-file=prod.json",
        ],
      },
    ],
    related: [
      { label: "Installation", slug: "installation" },
      { label: "soroq.yaml", slug: "soroq-yaml-reference" },
      { label: "Sign in and CI", slug: "authentication" },
    ],
  },

  // ---------------------------------------------------------------- soroq-yaml-reference
  {
    slug: "soroq-yaml-reference",
    title: "soroq.yaml and project files",
    group: "Reference",
    order: 2,
    summary: "What soroq init writes, which files to commit, and which one to back up.",
    metadata: { written_by: "soroq init", location: "next to pubspec.yaml" },
    sections: [
      {
        heading: "Example",
        anchor: "example",
        intro: "`soroq init` writes this file. Most apps never edit it.",
        commands: [
          `app_id: com.example.my_app
channel: stable
runtime_id_strategy: manifest_trust_v1
ios_engine:
  enabled: true
manifest_trust:
  keyset_version: 1
  keys:
    - id: com.example.my_app-project-signing
      public_key: <written by soroq init>`,
        ],
      },
      {
        heading: "Keys",
        anchor: "keys",
        rows: [
          { term: "app_id", detail: "The id of your app at Soroq. The default is the Android `applicationId`. Do not change it after a release." },
          { term: "channel", detail: "The channel your builds take patches from." },
          { term: "ios_engine.enabled", detail: "Turns iOS patching on." },
          { term: "manifest_trust", detail: "The public keys a store build trusts. `soroq init` writes them. Do not edit them." },
          { term: "runtime_id_strategy", detail: "How a build is identified. Leave it as written." },
          { term: "flavors", detail: "Optional. Gives each flavor its own channel." },
        ],
      },
      {
        heading: "Flavors",
        anchor: "flavors",
        intro:
          "Two flavors at the same version need two channels. A build of a declared flavor uses the channel of that flavor for its release and its patches.",
        commands: [
          `flavors:
  prod:
    channel: stable
  dev:
    channel: dev`,
        ],
      },
      {
        heading: "Project files",
        anchor: "project-files",
        rows: [
          { term: "Commit", detail: "`soroq.yaml`, `pubspec.yaml`, `pubspec.lock`, the `soroq/` directory and, after the first release, `soroq.lock`." },
          { term: "Do not commit", detail: "`.soroq/`. `soroq init` adds it to `.gitignore`." },
          { term: "soroq.lock", detail: "Records the build tools each release was made with, so that patches use the same ones." },
        ],
        callouts: [
          { tone: "warning", title: "Back up the signing seed", body: BACK_UP_SEED },
          {
            tone: "warning",
            title: "On another machine",
            body: "Restore the seed before you run any soroq command there. If it is missing, `soroq init` and an iOS release or patch create a new one, and builds already shipped refuse patches signed with it.",
          },
        ],
      },
    ],
    related: [
      { label: "CLI commands", slug: "cli" },
      { label: "Security", slug: "security-model" },
    ],
  },

  // ---------------------------------------------------------------- compatibility-limitations
  {
    slug: "compatibility-limitations",
    title: "What a patch can change",
    group: "Reference",
    order: 3,
    summary: "What fits in a patch, what needs a store release, and which app setups are supported.",
    metadata: { flutter: FLUTTER },
    sections: [
      {
        heading: "In a patch",
        anchor: "in-a-patch",
        rows: [
          { term: "Your Dart code", detail: "Screens, logic, state, text and styles written in Dart." },
          { term: "Pure Dart packages", detail: "Can often be added or upgraded in a patch. When one cannot, the CLI refuses and says why." },
          { term: "dart-define values", detail: "Can be changed in a patch when you give all of them again." },
        ],
      },
      {
        heading: "Needs a store release",
        anchor: "needs-a-store-release",
        rows: [
          { term: "Native code", detail: "Kotlin, Java, Swift, Objective-C, C or C++." },
          { term: "Plugins with native code", detail: "Adding or upgrading one." },
          { term: "Images, fonts and other assets", detail: "Also the assets inside a package." },
          { term: "New icons", detail: "An icon the store build did not already use, because icon fonts are trimmed when the app is built." },
          { term: "A new Flutter version", detail: "A patch is built with the tools that built its release." },
          { term: "A new version:", detail: "A patch keeps the version of its release." },
        ],
        callouts: [
          {
            tone: "note",
            title: "Check before you publish",
            body: "The CLI refuses a patch when it finds one of these. Compare `pubspec.lock`, `android/` and `ios/` with the commit of the store build as well.",
          },
        ],
      },
      {
        heading: "Supported app setups",
        anchor: "supported-app-setups",
        rows: [
          { term: "Standard Flutter apps", detail: "Supported on Android and iOS." },
          { term: "Obfuscated builds", detail: "Supported on Android and iOS." },
          { term: "Flavors", detail: "Supported on Android. On iOS, declare the flavor in `soroq.yaml`." },
          { term: "Flutter inside a native app", detail: "Not supported. The CLI stops before it builds anything." },
          { term: "Several Flutter engines, or several windows, on iOS", detail: "Not supported. The CLI stops before it builds anything." },
        ],
      },
      {
        heading: "How a patched iOS app differs",
        anchor: "how-a-patched-ios-app-differs",
        rows: [
          { term: "Speed", detail: "Code a patch did not change is still compiled code. Code a patch does change is interpreted: fine for screens and normal logic, but a long calculation in a loop runs many times slower. Ship heavy calculations in a store release." },
          { term: "Deep recursion", detail: "Reaches the stack limit sooner. In our test this happened in a widget tree about 3,600 widgets deep." },
          { term: "toString() of Flutter objects", detail: "Prints values, for example `Size(35.1, 40.0)`, where a store build prints `Instance of 'Size'`. Do not show it to users or use it as a key." },
          { term: "New fields and isolates", detail: "A value a patch puts in a new field of a framework or package object is not copied when the object is sent to another isolate." },
        ],
      },
    ],
    related: [
      { label: "Android guide", slug: "android-quickstart" },
      { label: "iOS guide", slug: "ios-quickstart" },
      { label: "Current versions", slug: "product-status" },
    ],
  },

  // ---------------------------------------------------------------- security-model
  {
    slug: "security-model",
    title: "Security",
    group: "Reference",
    order: 4,
    summary: "How a phone decides whether to run a patch, and what you must keep safe.",
    metadata: { signature: "Ed25519", digest: "SHA-256" },
    sections: [
      {
        heading: "What the phone checks",
        anchor: "what-the-phone-checks",
        rows: [
          { term: "Signature", detail: "The patch must be signed with a key the store build trusts." },
          { term: "Content", detail: "The SHA-256 of the download must match the signed value. A changed file is refused." },
          { term: "The right build", detail: "The patch must belong to this exact build of the app and to its channel." },
        ],
        callouts: [
          { tone: "verified", title: "When a check fails", body: "The patch is not used. The app keeps running the code it already has." },
        ],
      },
      {
        heading: "What you must keep safe",
        anchor: "what-you-must-keep-safe",
        rows: [
          { term: "The signing seed", detail: "`.soroq/manifest_signing_key.seed`. If you lose it, you can no longer patch the iOS builds you have shipped. If someone else gets it, they can sign patches those builds trust." },
          { term: "Tokens", detail: "A Soroq token can publish patches for every app of the account. Keep it in a secret store, and run `soroq logout` on a computer you give away." },
        ],
      },
      {
        heading: "The tools you download",
        anchor: "the-tools-you-download",
        intro:
          "The CLI installer checks the SHA-256 of the CLI. `soroq setup` checks the signature, size and SHA-256 of every engine and SDK before it unpacks it.",
      },
      {
        heading: "What a device sends",
        anchor: "what-a-device-sends",
        intro:
          "An update check sends the app id, the id of the build, the channel and a random id for the installation, which is used for staged rollouts. After a start the app reports the patch number, whether it worked, and the kind of failure. It sends nothing about your users or their content. Declare these requests in your app's privacy answers.",
      },
    ],
    related: [
      { label: "soroq.yaml and project files", slug: "soroq-yaml-reference" },
      { label: "Sign in and CI", slug: "authentication" },
    ],
  },

  // ---------------------------------------------------------------- product-status
  {
    slug: "product-status",
    title: "Current versions",
    group: "Reference",
    order: 5,
    summary: "What soroq setup installs today, and what was tested on real phones.",
    metadata: { cli: PRODUCT.cliVersion, flutter: FLUTTER },
    sections: [
      {
        heading: "Versions",
        anchor: "versions",
        rows: [
          { term: "CLI", detail: `soroq ${PRODUCT.cliVersion}` },
          { term: "Flutter", detail: FLUTTER },
          { term: "soroq_flutter", detail: PRODUCT.packages.soroqFlutter },
          { term: "soroq_sdk", detail: PRODUCT.packages.soroqSdk },
          { term: "Computers", detail: "macOS and Linux. iOS builds need a Mac." },
        ],
      },
      {
        heading: "Tested on real phones",
        anchor: "tested-on-real-phones",
        intro:
          "On 24 December 2026 the versions above ran the full cycle on real phones: install, patch, restart, second patch, rollback, patch again, and refusal of a changed patch file.",
        rows: [
          { term: "iPhone 15 Pro", detail: "Passed, with a normal build and with an obfuscated build." },
          { term: "Pixel 7", detail: "Passed." },
        ],
      },
      {
        heading: "Build ids",
        anchor: "build-ids",
        intro: "You never type these. Compare them with `soroq toolchain list` when you check a machine.",
        rows: [
          { term: "iOS engine", detail: PRODUCT.iosToolchainId },
          { term: "Android engine", detail: PRODUCT.androidToolchainId },
          { term: "Soroq Flutter SDK", detail: PRODUCT.frontendId },
        ],
      },
      {
        heading: "Not available yet",
        anchor: "not-available-yet",
        rows: [
          { term: "Images, fonts and other assets in a patch", detail: "Ship them in a store release." },
          { term: "Windows", detail: "The CLI runs on macOS and Linux." },
          { term: "Other Flutter versions", detail: "`soroq flutter versions list` shows what is offered now." },
        ],
      },
    ],
    related: [
      { label: "What a patch can change", slug: "compatibility-limitations" },
      { label: "Installation", slug: "installation" },
    ],
  },

  // ---------------------------------------------------------------- troubleshooting
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    group: "Reference",
    order: 6,
    summary: "Messages you may see, what they mean and what to do.",
    metadata: { first_step: "soroq doctor" },
    sections: [
      {
        heading: "Start here",
        anchor: "start-here",
        intro: "doctor lists what is wrong with the project. `support-bundle` collects information you can send to Soroq, with secrets removed.",
        commands: ["soroq doctor\nsoroq support-bundle"],
      },
      {
        heading: "Signing in",
        anchor: "signing-in",
        rows: [
          { term: "Operator <email> is not allowlisted for this hosted surface.", detail: "This Google account has not been enabled for Soroq. Sign in with the one that was, or send Soroq the email shown in the message." },
          { term: "401 or 403 right after soroq login", detail: "`SOROQ_OPERATOR_TOKEN` is set in your shell and is used instead of the login. Unset it or correct it." },
          { term: "Hosted operator surface is not configured yet.", detail: "The website could not finish the request. Your app is fine. Try again later; `soroq analytics` and `soroq rollback` do not use the website." },
          { term: "<app> is a personal app and has no members", detail: "The app belongs to the account that made its first release. Release and patch from that account, or ask Soroq to move the app into an organization." },
        ],
      },
      {
        heading: "Releases and patches",
        anchor: "releases-and-patches",
        rows: [
          { term: "release <id> already exists", detail: "That version was already released. Raise the part of `version:` before the +. A higher build number alone is not enough." },
          { term: "no freehand base release for runtime-id", detail: "The files of the store build are not on this machine, or `version:` has changed. Restore `.soroq/releases/` and set `version:` back to the released value." },
          { term: "no patchable change detected", detail: "The Dart code is the same as in the store build, so nothing was built. Check that you are in the right directory and branch." },
          { term: "refused", detail: "The change cannot be sent as a patch. The message says why. Ship it in a store release." },
        ],
      },
      {
        heading: "The patch does not show on a phone",
        anchor: "the-patch-does-not-show-on-a-phone",
        rows: [
          { term: "Open the app twice", detail: "The first launch downloads the patch. The next launch starts it. Close the app fully in between." },
          { term: "Check the rollout", detail: "With `--rollout 10`, nine of ten phones do not get the patch yet." },
          { term: "Check the build", detail: "The phone must run the file Soroq built for this release, not a rebuild." },
          { term: "Read the reports", detail: "`soroq analytics` shows failures and their reasons." },
        ],
      },
    ],
    related: [
      { label: "Getting started", slug: "getting-started" },
      { label: "What a patch can change", slug: "compatibility-limitations" },
      { label: "CLI commands", slug: "cli" },
    ],
  },
];

export const docRegistry: DocPage[] = pages;

export function pageBySlug(slug: string): DocPage | undefined {
  return docRegistry.find((p) => p.slug === slug);
}

// Reading order derived from (group order, page order) — drives prev/next.
export function orderedPages(): DocPage[] {
  const groupOrder = new Map(NAV_GROUPS.map((g) => [g.label, g.order]));
  return [...docRegistry].sort((a, b) => {
    const ga = groupOrder.get(a.group) ?? 99;
    const gb = groupOrder.get(b.group) ?? 99;
    return ga !== gb ? ga - gb : a.order - b.order;
  });
}

export function prevNext(slug: string): {
  prev?: DocPage;
  next?: DocPage;
} {
  const ordered = orderedPages();
  const i = ordered.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return { prev: ordered[i - 1], next: ordered[i + 1] };
}

// Nav model: groups, each with its pages in order, for the left sidebar.
export function navModel(): { group: string; pages: DocPage[] }[] {
  return [...NAV_GROUPS]
    .sort((a, b) => a.order - b.order)
    .map((g) => ({
      group: g.label,
      pages: docRegistry
        .filter((p) => p.group === g.label)
        .sort((a, b) => a.order - b.order),
    }))
    .filter((g) => g.pages.length > 0);
}
