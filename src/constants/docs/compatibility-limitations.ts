import { FLUTTER } from "@/constants/docs/common";
import type { DocPage } from "@/types/docs";

const page: DocPage = {
    slug: "compatibility-limitations",
    title: "What a patch can change",
    group: "Reference",
    order: 3,
    summary:
        "What fits in a patch, what needs a store release, and which app setups are supported.",
    metadata: { flutter: FLUTTER },
    sections: [
        {
            heading: "In a patch",
            anchor: "in-a-patch",
            rows: [
                {
                    term: "Your Dart code",
                    detail: "Screens, logic, state, text and styles written in Dart.",
                },
                {
                    term: "Pure Dart packages",
                    detail: "Can often be added or upgraded in a patch. When one cannot, the CLI refuses and says why.",
                },
                {
                    term: "dart-define values",
                    detail: "Can be changed in a patch when you give all of them again.",
                },
            ],
        },
        {
            heading: "Needs a store release",
            anchor: "needs-a-store-release",
            rows: [
                { term: "Native code", detail: "Kotlin, Java, Swift, Objective-C, C or C++." },
                { term: "Plugins with native code", detail: "Adding or upgrading one." },
                {
                    term: "Images, fonts and other assets",
                    detail: "Also the assets inside a package.",
                },
                {
                    term: "New icons",
                    detail: "An icon the store build did not already use, because icon fonts are trimmed when the app is built.",
                },
                {
                    term: "A new Flutter version",
                    detail: "A patch is built with the tools that built its release.",
                },
                { term: "A new version:", detail: "A patch keeps the version of its release." },
            ],
            callouts: [
                {
                    tone: "note",
                    title: "Check before you publish",
                    body: "The CLI refuses a patch when it finds one of these. Compare `pubspec.lock`, `android/` and `ios/` with the commit of the store build as well.",
                },
            ],
        },
        {
            heading: "Supported app setups",
            anchor: "supported-app-setups",
            rows: [
                { term: "Standard Flutter apps", detail: "Supported on Android and iOS." },
                { term: "Obfuscated builds", detail: "Supported on Android and iOS." },
                {
                    term: "Flavors",
                    detail: "Supported on Android. On iOS, declare the flavor in `soroq.yaml`.",
                },
                {
                    term: "Flutter inside a native app",
                    detail: "Not supported. The CLI stops before it builds anything.",
                },
                {
                    term: "Several Flutter engines, or several windows, on iOS",
                    detail: "Not supported. The CLI stops before it builds anything.",
                },
            ],
        },
        {
            heading: "How a patched iOS app differs",
            anchor: "how-a-patched-ios-app-differs",
            rows: [
                {
                    term: "Speed",
                    detail: "Code a patch did not change is still compiled code. Code a patch does change is interpreted: fine for screens and normal logic, but a long calculation in a loop runs many times slower. Ship heavy calculations in a store release.",
                },
                {
                    term: "Deep recursion",
                    detail: "Reaches the stack limit sooner. In our test this happened in a widget tree about 3,600 widgets deep.",
                },
                {
                    term: "toString() of Flutter objects",
                    detail: "Prints values, for example `Size(35.1, 40.0)`, where a store build prints `Instance of 'Size'`. Do not show it to users or use it as a key.",
                },
                {
                    term: "New fields and isolates",
                    detail: "A value a patch puts in a new field of a framework or package object is not copied when the object is sent to another isolate.",
                },
            ],
        },
    ],
    related: [
        { label: "Android guide", slug: "android-quickstart" },
        { label: "iOS guide", slug: "ios-quickstart" },
        { label: "Current versions", slug: "product-status" },
    ],
};

export default page;
