import { FLUTTER } from "@/constants/docs/common";
import { PRODUCT } from "@/lib/config/product";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
            intro: "On 24 December 2026 the versions above ran the full cycle on real phones: install, patch, restart, second patch, rollback, patch again, and refusal of a changed patch file.",
            rows: [
                {
                    term: "iPhone 15 Pro",
                    detail: "Passed, with a normal build and with an obfuscated build.",
                },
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
                {
                    term: "Images, fonts and other assets in a patch",
                    detail: "Ship them in a store release.",
                },
                { term: "Windows", detail: "The CLI runs on macOS and Linux." },
                {
                    term: "Other Flutter versions",
                    detail: "`soroq flutter versions list` shows what is offered now.",
                },
            ],
        },
    ],
    related: [
        { label: "What a patch can change", slug: "compatibility-limitations" },
        { label: "Installation", slug: "installation" },
    ],
};

export default page;
