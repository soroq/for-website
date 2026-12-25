import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
                {
                    term: "Operator <email> is not allowlisted for this hosted surface.",
                    detail: "This Google account has not been enabled for Soroq. Sign in with the one that was, or send Soroq the email shown in the message.",
                },
                {
                    term: "401 or 403 right after soroq login",
                    detail: "`SOROQ_OPERATOR_TOKEN` is set in your shell and is used instead of the login. Unset it or correct it.",
                },
                {
                    term: "Hosted operator surface is not configured yet.",
                    detail: "The website could not finish the request. Your app is fine. Try again later; `soroq analytics` and `soroq rollback` do not use the website.",
                },
                {
                    term: "<app> is a personal app and has no members",
                    detail: "The app belongs to the account that made its first release. Release and patch from that account, or ask Soroq to move the app into an organization.",
                },
            ],
        },
        {
            heading: "Releases and patches",
            anchor: "releases-and-patches",
            rows: [
                {
                    term: "release <id> already exists",
                    detail: "That version was already released. Raise the part of `version:` before the +. A higher build number alone is not enough.",
                },
                {
                    term: "no freehand base release for runtime-id",
                    detail: "The files of the store build are not on this machine, or `version:` has changed. Restore `.soroq/releases/` and set `version:` back to the released value.",
                },
                {
                    term: "no patchable change detected",
                    detail: "The Dart code is the same as in the store build, so nothing was built. Check that you are in the right directory and branch.",
                },
                {
                    term: "refused",
                    detail: "The change cannot be sent as a patch. The message says why. Ship it in a store release.",
                },
            ],
        },
        {
            heading: "The patch does not show on a phone",
            anchor: "the-patch-does-not-show-on-a-phone",
            rows: [
                {
                    term: "Open the app twice",
                    detail: "The first launch downloads the patch. The next launch starts it. Close the app fully in between.",
                },
                {
                    term: "Check the rollout",
                    detail: "With `--rollout 10`, nine of ten phones do not get the patch yet.",
                },
                {
                    term: "Check the build",
                    detail: "The phone must run the file Soroq built for this release, not a rebuild.",
                },
                {
                    term: "Read the reports",
                    detail: "`soroq analytics` shows failures and their reasons.",
                },
            ],
        },
    ],
    related: [
        { label: "Getting started", slug: "getting-started" },
        { label: "What a patch can change", slug: "compatibility-limitations" },
        { label: "CLI commands", slug: "cli" },
    ],
};

export default page;
