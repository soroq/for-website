import { API } from "@/constants/docs/common";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
            intro: "Opens soroq.dev in your browser. Sign in with the Google account that was enabled for Soroq and confirm. You need this to publish and to read reports. Installing, `soroq init` and `soroq doctor` work without it.",
            commands: ["soroq login\nsoroq whoami\nsoroq logout"],
            rows: [
                { term: "On macOS", detail: "The token is kept in the Keychain." },
                {
                    term: "Elsewhere",
                    detail: "The token is kept in `~/.soroq/config.json`, readable only by you.",
                },
                {
                    term: "Over SSH",
                    detail: "`soroq login --no-open` prints the address instead of opening a browser.",
                },
                {
                    term: "Sign out",
                    detail: "`soroq logout` cancels the token and removes it from this computer.",
                },
            ],
        },
        {
            heading: "Sign in from CI",
            anchor: "sign-in-from-ci",
            intro: "A CI job signs in with two environment variables. When the token is set, the CLI uses it instead of a stored login.",
            env: [
                {
                    name: "SOROQ_OPERATOR_TOKEN",
                    example: "<token>",
                    origin: "soroq-returns",
                    note: "A Soroq token. Store it as a masked secret.",
                },
                {
                    name: "SOROQ_OPERATOR_EMAIL",
                    example: "you@example.com",
                    origin: "you-choose",
                    note: "The account email the token belongs to.",
                },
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
                {
                    term: ".soroq/manifest_signing_key.seed",
                    detail: "For every iOS release, patch and rollback. Write it from a masked secret before the first soroq command, with file mode 600. If it is missing, a release or patch creates a new one without asking, and builds already shipped refuse it.",
                },
                {
                    term: ".soroq/releases/",
                    detail: "From the machine that built the store release, for every iOS patch and rollback.",
                },
            ],
        },
    ],
    related: [
        { label: "Security", slug: "security-model" },
        { label: "Troubleshooting", slug: "troubleshooting" },
    ],
};

export default page;
