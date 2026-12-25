import { PRODUCT } from "@/lib/config/product";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
                {
                    term: "soroq init",
                    detail: "Add Soroq to a Flutter app. `--dry-run` shows the changes without writing them.",
                },
                {
                    term: "soroq setup",
                    detail: "Install the build tools: `soroq setup android`, `soroq setup ios`, or `--platforms=android,ios`.",
                },
                { term: "soroq login", detail: "Sign in through your browser." },
                {
                    term: "soroq doctor",
                    detail: "Check whether the project is ready, and say what to fix.",
                },
            ],
        },
        {
            heading: "Ship updates",
            anchor: "ship-updates",
            rows: [
                { term: "soroq release", detail: "Build and register a store release." },
                { term: "soroq patch", detail: "Build and publish a code update for a release." },
                {
                    term: "soroq patches",
                    detail: "List your updates, check one, change its rollout or its track: list, status, health, rollout, promote, set-track.",
                },
                {
                    term: "soroq rollback",
                    detail: "Return users to the store build or the version before.",
                },
                {
                    term: "soroq analytics",
                    detail: "See how many devices started each patch, how many failed and why.",
                },
                { term: "soroq preview", detail: "Show what is published for a platform." },
            ],
        },
        {
            heading: "Look around",
            anchor: "look-around",
            rows: [
                {
                    term: "soroq status",
                    detail: "Show the local and the remote state of this project.",
                },
                { term: "soroq whoami", detail: "Show who you are signed in as." },
                { term: "soroq inspect", detail: "Show the Soroq data inside a built app file." },
                {
                    term: "soroq app",
                    detail: "List or manage your apps: create, list, status, delete.",
                },
            ],
        },
        {
            heading: "Manage the tools",
            anchor: "manage-the-tools",
            rows: [
                {
                    term: "soroq flutter",
                    detail: "Choose a supported Flutter version with `soroq flutter versions list` and `soroq flutter use <version>`.",
                },
                { term: "soroq toolchain", detail: "Install, list or check engines." },
                { term: "soroq frontend", detail: "Install, list or check the Soroq Flutter SDK." },
                { term: "soroq cache", detail: "List or remove installed build tools." },
                { term: "soroq update", detail: "Update the CLI." },
                {
                    term: "soroq support-bundle",
                    detail: "Collect information to send for help, with secrets removed.",
                },
                { term: "soroq logout", detail: "Sign out." },
                {
                    term: "soroq uninstall",
                    detail: "Remove `~/.soroq` and the CLI. Needs `--yes`.",
                },
            ],
        },
        {
            heading: "Flutter build flags",
            anchor: "flutter-build-flags",
            intro: "Give extra Flutter flags after --. A patch uses the `--dart-define` values of its release. To change one in a patch, give all of the app's values again on `soroq patch android` or `soroq patch ios --engine`.",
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
};

export default page;
