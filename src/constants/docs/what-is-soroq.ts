import { FLUTTER } from "@/constants/docs/common";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
            intro: "You build your store release with the Soroq CLI. When you find a bug, you fix the Dart code and publish a patch. The CLI compares the fix with the exact store build and sends only the difference. Each phone downloads the patch while the app runs and starts it at the next launch.",
            rows: [
                {
                    term: "Release",
                    detail: "The build you upload to the store, made by `soroq release`. Every patch belongs to one release.",
                },
                {
                    term: "Patch",
                    detail: "A Dart code change for one release. You choose the percentage of devices that get it.",
                },
                {
                    term: "Rollback",
                    detail: "Sends devices back to the code in the store build at a later launch.",
                },
                {
                    term: "Channel",
                    detail: "A name such as stable or beta. A build only takes patches from its own channel.",
                },
            ],
        },
        {
            heading: "What you install",
            anchor: "what-you-install",
            rows: [
                {
                    term: "soroq",
                    detail: "The command-line tool. It builds releases and patches, publishes them, and shows how they are doing.",
                },
                {
                    term: "Build tools",
                    detail: `The Soroq build of Flutter ${FLUTTER} and one engine for each platform. soroq setup downloads and checks them. Your own Flutter SDK is not touched.`,
                },
                {
                    term: "soroq_flutter",
                    detail: "The package inside your app that checks for patches, verifies them and starts them. You write no Dart code for it.",
                },
                {
                    term: "Console",
                    detail: "The website where you see releases, patches and device reports.",
                },
            ],
        },
        {
            heading: "What a patch cannot do",
            anchor: "what-a-patch-cannot-do",
            intro: "A patch carries Dart code only. Native code, plugins with native code, images, fonts and a new Flutter version need a store release. The full list is on the page about what a patch can change.",
        },
    ],
    related: [
        { label: "Before you begin", slug: "before-you-begin" },
        { label: "Getting started", slug: "getting-started" },
        { label: "What a patch can change", slug: "compatibility-limitations" },
    ],
};

export default page;
