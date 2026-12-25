export type Platform = "android" | "ios";

export type CalloutTone =
    "note" | "warning" | "experimental" | "device" | "verified" | "staged" | "rollback";

export type DocCallout = { tone: CalloutTone; title?: string; body: string };

export type CodeTab = { platform: Platform; label?: string; code: string };

export type DocEnvVar = {
    name: string; // e.g. SOROQ_APP_ID
    example: string; // a concrete example value
    origin: "you-choose" | "generated" | "soroq-returns" | "constant";
    note: string;
};

export type DocRow = { term: string; detail: string };

export type DocSection = {
    heading: string;
    anchor: string; // slug of heading; stable deep-link target
    platform?: Platform; // section only shown when this platform is active
    intro?: string;
    cwd?: string; // working directory the commands assume
    env?: DocEnvVar[]; // `export SOROQ_*` setup rendered as an explained block
    commands?: string[]; // platform-neutral shell commands
    codeTabs?: CodeTab[]; // platform-specific commands (selector-driven)
    output?: string; // expected output of the step
    next?: string; // the command/step that comes next
    callouts?: DocCallout[];
    rows?: DocRow[];
};

export type DocRelated = { label: string; slug: string };

export type DocPage = {
    slug: string; // clean URL segment, no leading slash, no .html
    title: string;
    group: string; // nav group label; ties to NAV_GROUPS order
    order: number; // order within the group
    summary: string; // one-line description (nav + search + meta)
    platform?: Platform; // page is inherently single-platform
    status?: "experimental" | "stable";
    sections: DocSection[];
    related?: DocRelated[];
    metadata: Record<string, string>;
};

export type NavGroup = { label: string; order: number };
