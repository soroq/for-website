import { siteLinks } from "@/lib/config/links";

export const FAQ = [
    {
        q: "Can I patch an app that’s already in the store?",
        a: "Yes, once you ship a store release built with Soroq. Users need to install that version before they can receive Dart patches.",
    },
    {
        q: "When will users see a fix?",
        a: "The app downloads the patch in the background and verifies it. Your users see the change the next time they open the app.",
    },
    {
        q: "How does the app verify a patch?",
        a: "The device checks the signature and file digest, then confirms the patch matches its build and channel. If any check fails, the app keeps running the current code.",
        link: { label: "Read the security model", href: siteLinks.guide("security-model") },
    },
    {
        q: "How do I limit the first rollout?",
        a: "Add --rollout 10 to include 10% of devices. On Android, omitting this flag publishes to 100%. On iOS, omitting it builds the patch without publishing. Check the launch reports before increasing the percentage.",
    },
    {
        q: "What if a patch crashes on launch?",
        a: "The device returns to the last working version after the first crash of a new patch on Android or two consecutive failed launches on iOS. You can also roll back the rollout to the store build with the CLI.",
    },
    {
        q: "What should I know before shipping on iOS?",
        a: "Use a Mac with Xcode and your app’s signing credentials. Changed code runs through an interpreter, so keep intensive calculations in a store release. Review Apple’s App Review Guideline 2.5.2 for your app before shipping.",
    },
    {
        q: "Do I need an account to try Soroq?",
        a: "You can run the demo, install the CLI, initialize a project and run soroq doctor without signing in. Publishing patches and reading device reports require a Google account enabled for Soroq.",
    },
    {
        q: "What does Soroq access through Google?",
        a: "Soroq uses Google Sign-In for developer authentication. Firebase receives your account ID, verified email and basic profile. Soroq uses your identity to authorize releases and show who published each patch. We don’t request access to your photos, files or messages. We don’t use Google APIs to generate or edit images.",
        link: { label: "Read the Privacy Policy", href: siteLinks.privacy },
    },
];
