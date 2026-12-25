import {
    formatMetric,
    formatRecordText,
    getRecordValue,
    nestedRecord,
    nestedRecords,
} from "@/components/console/helpers/records";
import { type ConsoleStat, type JsonRecord } from "@/types/console";
import {
    type ProductCommandRow,
    type ProductReadinessView,
} from "@/types/console/productReadiness";

export const defaultDeveloperCommandRows: ProductCommandRow[] = [
    { label: "Sign in", command: "soroq login" },
    { label: "Install the build tools", command: "soroq setup --platforms=android,ios" },
    { label: "Set up the project", command: "soroq init\nsoroq doctor" },
    { label: "Build an Android release", command: "soroq release --platforms=android" },
    {
        label: "Send a patch to 10% of Android devices",
        command: "soroq patch --platforms=android --rollout 10",
    },
    { label: "Roll back an Android patch", command: "soroq rollback android" },
];

export function buildProductReadinessView(product: JsonRecord | null): ProductReadinessView {
    const ownership = nestedRecord(product, "ownership");
    const developer = nestedRecord(product, "developer_experience");
    const billing = nestedRecord(product, "billing");
    const trust = nestedRecord(product, "trust");
    const domains = nestedRecord(product, "domains");

    const productCommands = nestedRecords(developer, "commands")
        .map((row) => ({
            label: formatRecordText(row, ["label"], "Command"),
            command: formatRecordText(row, ["command"], ""),
        }))
        .filter((row) => row.command.trim());

    function stat(
        record: JsonRecord | null,
        key: string,
        label: string,
        helper: string,
    ): ConsoleStat {
        const raw = getRecordValue(record, [key]);
        let value = formatMetric(raw, "Not reported");
        if (raw === true || raw === "true") value = "Enabled";
        if (raw === false || raw === "false") value = "Disabled";

        return { label, value: value.replaceAll("_", " "), helper };
    }

    return {
        developerCommandRows: productCommands.length
            ? productCommands
            : defaultDeveloperCommandRows,
        ownershipRows: [
            stat(ownership, "mode", "Access rule", "How Soroq determines which apps you can see."),
            stat(
                ownership,
                "visible_app_count",
                "Visible apps",
                "Apps you can open with this account.",
            ),
            stat(
                ownership,
                "owned_app_count",
                "Your apps",
                "Apps registered to your email address.",
            ),
            stat(
                ownership,
                "unowned_visible_app_count",
                "Without an owner",
                "Visible apps with no owner on record.",
            ),
        ],
        billingRows: [
            stat(billing, "plan", "Current plan", "The plan assigned to this workspace."),
            stat(billing, "billable_apps", "Apps", "Registered apps counted toward your plan."),
            stat(
                billing,
                "billable_releases",
                "Releases",
                "Store builds counted toward your plan.",
            ),
            stat(
                billing,
                "billable_patches",
                "Patches",
                "Published updates counted toward your plan.",
            ),
        ],
        trustRows: [
            stat(
                trust,
                "firebase_operator_auth",
                "Operator sign-in",
                "Firebase authentication for console access.",
            ),
            stat(trust, "owner_scoping", "Owner access checks", "Limits app access by owner."),
            stat(
                trust,
                "signed_release_count",
                "Signed releases",
                "Releases with a recorded signature.",
            ),
            stat(
                trust,
                "rolled_back_patch_count",
                "Rolled back patches",
                "Updates withdrawn from delivery.",
            ),
        ],
        domainRows: [
            { label: "Website", value: formatRecordText(domains, ["marketing"], "") },
            { label: "Console", value: formatRecordText(domains, ["console"], "") },
            { label: "API", value: formatRecordText(domains, ["api"], "") },
            { label: "Docs", value: formatRecordText(domains, ["docs"], "") },
        ].filter((row) => row.value),
        sampledOwnershipApps: nestedRecords(ownership, "sampled_apps"),
    };
}
