import { siteLinks } from "@/lib/config/links";
import { installCommand, PRODUCT } from "@/lib/config/product";

export const SETUP = [
    {
        title: "Install CLI",
        body: "Run this in a terminal, then add the PATH line to your shell profile to keep it across sessions.",
        code: installCommand,
        link: PRODUCT.installScriptUrl,
        label: "Inspect the installer",
    },
    {
        title: "Build tools",
        body: "Choose your target. Android builds work on Linux and macOS. For iOS, use a Mac with Xcode.",
        targets: [
            { label: "Android", code: "soroq setup android" },
            { label: "iOS", code: "soroq setup ios" },
            { label: "Android + iOS", code: "soroq setup --platforms=android,ios" },
        ],
        link: siteLinks.guide("installation"),
        label: "Installation guide",
    },
    {
        title: "Check app",
        body: "Run from your Flutter project. Init adds the package and config. Back up your signing seed before you ship.",
        code: "soroq init\nsoroq doctor",
        link: siteLinks.guide("soroq-yaml-reference"),
        label: "Files and signing seed",
    },
];
