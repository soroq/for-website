import { FLUTTER } from "@/constants/docs/common";
import { installCommand, PRODUCT } from "@/lib/config/product";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
            intro: "The installer checks the SHA-256 of the download and installs soroq and `soroqctl` into `~/.soroq/bin`. Set `SOROQ_INSTALL_DIR` first to use another directory.",
            commands: [installCommand],
            output: `soroq ${PRODUCT.cliVersion}`,
        },
        {
            heading: "Install the build tools",
            anchor: "install-the-build-tools",
            intro: "The command reads a signed list and picks the matching parts, so there are no build ids to copy. Every archive is checked against its signed size and SHA-256 before it is unpacked. You do not need to be signed in.",
            commands: ["soroq setup --platforms=android,ios"],
            rows: [
                {
                    term: "Soroq Flutter SDK, both platforms",
                    detail: "About 730 MB to download, 2.4 GB on disk, in `~/.soroq/frontends/`",
                },
                {
                    term: "Android engine",
                    detail: "About 175 MB to download, 600 MB on disk, in `~/.soroq/toolchains/`",
                },
                {
                    term: "iOS engine",
                    detail: "About 26 MB to download, 72 MB on disk, in `~/.soroq/toolchains/`",
                },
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
            intro: "Optional, and only before your first release. The first command lists the versions Soroq supports. The second writes your choice into `soroq.lock`. Do not run it between a store build and its patches.",
            commands: [`soroq flutter versions list\nsoroq flutter use ${FLUTTER}`],
        },
        {
            heading: "Update, clean up, remove",
            anchor: "update-clean-up-remove",
            rows: [
                {
                    term: "soroq update",
                    detail: "Installs the newest CLI. Add `--check` to only look.",
                },
                {
                    term: "soroq cache list",
                    detail: "Shows installed build tools with their sizes.",
                },
                {
                    term: "soroq cache clean",
                    detail: "Lists the versions nothing uses. Add `--delete` to remove them.",
                },
                { term: "soroq uninstall --yes", detail: "Removes `~/.soroq` and the CLI." },
            ],
        },
    ],
    related: [
        { label: "Getting started", slug: "getting-started" },
        { label: "CLI commands", slug: "cli" },
        { label: "Troubleshooting", slug: "troubleshooting" },
    ],
};

export default page;
