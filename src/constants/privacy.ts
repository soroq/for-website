export const privacySections = [
    {
        id: "google-data",
        title: "What we collect from Google",
        paragraphs: [
            "When you choose Sign in with Google, Google provides Firebase Authentication with your Google account identifier, email address, whether the address is verified and basic profile information such as your name and profile picture URL, when available. Firebase creates a user ID for Soroq and maintains your sign-in provider and sign-in timestamps.",
            "Firebase issues tokens that keep you signed in. Your browser sends a Firebase ID token to Soroq when you make an authenticated request. Soroq never receives your Google password. We do not request access to your Gmail messages, Drive files, calendar or contacts.",
        ],
    },
    {
        id: "google-use",
        title: "How we use Google account data",
        paragraphs: [
            "We use the account identifiers to recognize your account across visits. Our server verifies the token, checks that you signed in with Google and confirms that Google verified your email address. We use that address to look up your workspace memberships and roles, decide which apps you can access and record who performed actions such as publishing or rolling back a patch. Your name and photo may be stored with your Firebase profile. They do not determine your permissions.",
            "If you approve a command-line sign-in, Soroq sends a one-time code to the local address shown in your browser. The CLI exchanges it for a Soroq credential linked to your verified email. This lets the CLI act with your Soroq permissions without giving it access to your Google services.",
            "We do not sell Google user data, use it for advertising or use it to train AI models.",
        ],
    },
    {
        id: "service-data",
        title: "Other information we collect and why",
        paragraphs: [
            "When you manage Flutter updates, we store the apps, team memberships, releases, patch files, signatures, rollout settings and commands you submit. We use them to deliver the right update, manage access, investigate failed releases and support rollbacks.",
            "Apps using Soroq can send an installation identifier, app and runtime versions, platform, channel, patch version and installation or launch results. We use these details to select compatible patches, keep staged rollouts consistent and show developers how updates perform. These update checks do not require the person using the app to sign in with Google.",
            "Our servers and network providers may log IP addresses, browser or client details, request times, paths, response codes and errors to secure the service and diagnose problems. When you contact support, we use your email address and the information you send to respond and resolve your request.",
        ],
    },
    {
        id: "sharing",
        title: "Who can see or receive your data",
        paragraphs: [
            "Google operates Firebase Authentication for Soroq. Cloudflare routes website traffic and forwards support mail to our support inbox hosted by Google. Our hosting and storage providers process requests and store service records and files for us. We share information with these providers as needed to run and protect Soroq.",
            "Authorized workspace members and administrators may see your email, role and actions in membership and activity records. We may also disclose necessary information to investigate abuse, protect users and the service or meet a legal obligation. These limits also apply to Google account data.",
        ],
    },
    {
        id: "storage",
        title: "Storage, security and retention",
        paragraphs: [
            "We use HTTPS for communications with our hosted services and verify identity and permissions on the server. Firebase stores your authentication record and keeps session information in your browser. We use a cookie to remember your theme and browser storage to remember your platform choice in the docs.",
            "We keep your Firebase profile while you have an account. Soroq stores your email and roles for as long as needed to manage access. CLI sign-in codes expire after five minutes or on use. The CLI stores its credential on your device and Soroq stores a hash to validate it until it expires or is revoked.",
            "We keep release files and workspace records while needed to deliver updates and maintain release history. After account deletion, shared release history and limited audit records may remain where necessary for workspace continuity, security or legal obligations. We keep support messages and diagnostic logs as needed to resolve issues and investigate abuse. Deleted information may remain in backups until they are replaced.",
        ],
    },
];
