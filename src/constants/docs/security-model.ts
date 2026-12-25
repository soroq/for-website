import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
                {
                    term: "Signature",
                    detail: "The patch must be signed with a key the store build trusts.",
                },
                {
                    term: "Content",
                    detail: "The SHA-256 of the download must match the signed value. A changed file is refused.",
                },
                {
                    term: "The right build",
                    detail: "The patch must belong to this exact build of the app and to its channel.",
                },
            ],
            callouts: [
                {
                    tone: "verified",
                    title: "When a check fails",
                    body: "The patch is not used. The app keeps running the code it already has.",
                },
            ],
        },
        {
            heading: "What you must keep safe",
            anchor: "what-you-must-keep-safe",
            rows: [
                {
                    term: "The signing seed",
                    detail: "`.soroq/manifest_signing_key.seed`. If you lose it, you can no longer patch the iOS builds you have shipped. If someone else gets it, they can sign patches those builds trust.",
                },
                {
                    term: "Tokens",
                    detail: "A Soroq token can publish patches for every app of the account. Keep it in a secret store, and run `soroq logout` on a computer you give away.",
                },
            ],
        },
        {
            heading: "The tools you download",
            anchor: "the-tools-you-download",
            intro: "The CLI installer checks the SHA-256 of the CLI. `soroq setup` checks the signature, size and SHA-256 of every engine and SDK before it unpacks it.",
        },
        {
            heading: "What a device sends",
            anchor: "what-a-device-sends",
            intro: "An update check sends the app id, the id of the build, the channel and a random id for the installation, which is used for staged rollouts. After a start the app reports the patch number, whether it worked, and the kind of failure. It sends nothing about your users or their content. Declare these requests in your app's privacy answers.",
        },
    ],
    related: [
        { label: "soroq.yaml and project files", slug: "soroq-yaml-reference" },
        { label: "Sign in and CI", slug: "authentication" },
    ],
};

export default page;
