import { buildProductReadinessView } from "@/components/console/helpers/productReadiness";
import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { isProductLayerTab } from "@/components/console/workspace/helpers/isProductLayerTab";
import { WorkspaceStats } from "@/components/console/workspace/WorkspaceStats";
import { pages } from "@/constants/console/workspace";
import { siteLinks } from "@/lib/config/links";
import type { ProductLayerTabPanelProps } from "@/types/console/workspace/ProductLayerTabPanel";
import { ArrowUpRight } from "lucide-react";
import { AccessPanel } from "./AccessPanel";
import { DeveloperPanel } from "./DeveloperPanel";

export function ProductLayerTabPanel({
    activeTab,
    productState,
    operatorEmail,
}: ProductLayerTabPanelProps) {
    if (!isProductLayerTab(activeTab)) return null;
    const page = pages[activeTab];
    const view = buildProductReadinessView(productState.data);
    const loading = productState.status === "loading" || productState.status === "idle";
    const hasSnapshot = !!productState.data;

    function renderPanel() {
        if (!hasSnapshot && loading) return <p role="status">Loading workspace…</p>;
        if (activeTab === "developer") return <AccessPanel view={view} />;
        if (!hasSnapshot)
            return (
                !productState.error && (
                    <p role="status">Workspace data is unavailable. Try refreshing.</p>
                )
            );
        if (activeTab === "ownership")
            return (
                <>
                    <WorkspaceStats rows={view.ownershipRows} />
                    {view.sampledOwnershipApps.length > 0 && <DeveloperPanel view={view} />}
                </>
            );
        if (activeTab === "billing") return <WorkspaceStats rows={view.billingRows} />;

        return (
            <>
                <WorkspaceStats rows={view.trustRows} />
                {view.domainRows.length > 0 && (
                    <section>
                        <h2>Service domains</h2>
                        <dl className="workspace-details">
                            {view.domainRows.map((row) => (
                                <div key={row.label}>
                                    <dt>{row.label}</dt>
                                    <dd className="font-mono text-sm">{row.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}
            </>
        );
    }

    return (
        <section className="workspace-page">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1>{page.title}</h1>
                <a
                    className="site-link focus-ring"
                    href={siteLinks.guide(page.guide)}
                >
                    {page.link}
                    <ArrowUpRight />
                </a>
            </div>
            {activeTab === "ownership" && (
                <p>
                    Signed in as <strong>{operatorEmail}</strong>
                </p>
            )}
            {activeTab === "developer" && (
                <p>
                    Install the <a href={siteLinks.guide("installation")}>Soroq CLI</a>, then run
                    the commands you need from your Flutter project folder.
                </p>
            )}
            {activeTab === "billing" && (
                <p>
                    Workspace usage reported by Soroq. Counts include only items that apply to your
                    plan.
                </p>
            )}
            {activeTab === "trust" && (
                <p>Review sign-in and app access settings, release signatures and rollbacks.</p>
            )}

            {productState.error && (
                <StateNotice
                    tone="error"
                    message={
                        hasSnapshot
                            ? `Showing the last available data. ${productState.error}`
                            : productState.error
                    }
                />
            )}
            {renderPanel()}
        </section>
    );
}
