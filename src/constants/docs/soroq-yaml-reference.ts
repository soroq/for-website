import { BACK_UP_SEED } from "@/constants/docs/common";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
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
                {
                    term: "app_id",
                    detail: "The id of your app at Soroq. The default is the Android `applicationId`. Do not change it after a release.",
                },
                { term: "channel", detail: "The channel your builds take patches from." },
                { term: "ios_engine.enabled", detail: "Turns iOS patching on." },
                {
                    term: "manifest_trust",
                    detail: "The public keys a store build trusts. `soroq init` writes them. Do not edit them.",
                },
                {
                    term: "runtime_id_strategy",
                    detail: "How a build is identified. Leave it as written.",
                },
                { term: "flavors", detail: "Optional. Gives each flavor its own channel." },
            ],
        },
        {
            heading: "Flavors",
            anchor: "flavors",
            intro: "Two flavors at the same version need two channels. A build of a declared flavor uses the channel of that flavor for its release and its patches.",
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
                {
                    term: "Commit",
                    detail: "`soroq.yaml`, `pubspec.yaml`, `pubspec.lock`, the `soroq/` directory and, after the first release, `soroq.lock`.",
                },
                {
                    term: "Do not commit",
                    detail: "`.soroq/`. `soroq init` adds it to `.gitignore`.",
                },
                {
                    term: "soroq.lock",
                    detail: "Records the build tools each release was made with, so that patches use the same ones.",
                },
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
};

export default page;
