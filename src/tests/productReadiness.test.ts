import { buildProductReadinessView } from "@/components/console/helpers/productReadiness";
import { describe, expect, it } from "vitest";

describe("workspace information", () => {
    it("leaves absent billing, ownership and security data unknown", () => {
        const view = buildProductReadinessView({});

        for (const row of [...view.billingRows, ...view.ownershipRows, ...view.trustRows]) {
            expect(row.value).toBe("Not reported");
        }

        expect(view.domainRows).toHaveLength(0);
    });

    it("distinguishes reported zeroes and disabled settings from missing data", () => {
        const view = buildProductReadinessView({
            trust: {
                firebase_operator_auth: true,
                owner_scoping: false,
                rolled_back_patch_count: 0,
            },
            billing: { plan: "free_beta", billable_apps: 1, billable_patches: 0 },
        });

        expect(view.trustRows.map((row) => row.value)).toEqual([
            "Enabled",
            "Disabled",
            "Not reported",
            "0",
        ]);
        expect(view.billingRows.map((row) => row.value)).toEqual([
            "free beta",
            "1",
            "Not reported",
            "0",
        ]);
    });

    it("keeps server commands and limits the sample patch rollout to 10 percent", () => {
        const commands = [{ label: "Help", command: "soroq --help" }];
        expect(
            buildProductReadinessView({ developer_experience: { commands } }).developerCommandRows,
        ).toEqual(commands);
        const fallback = buildProductReadinessView(null).developerCommandRows;
        expect(fallback.find((row) => row.command.startsWith("soroq patch "))?.command).toContain(
            "--rollout 10",
        );
    });
});
