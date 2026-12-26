import { OperatorAnalyticsPage } from "@/components/console/analytics/OperatorAnalyticsPage";
import { buildAnalyticsView } from "@/components/console/helpers/analytics";
import { AppHeader } from "@/components/console/shell/AppHeader";
import { AppsHome } from "@/components/console/shell/AppsHome";
import { ProductLayerTabPanel } from "@/components/console/workspace/ProductLayerTabPanel";
import { Button } from "@/components/ui/button";
import { SECTION_LABELS } from "@/constants/console";
import { HOME_ROUTE } from "@/constants/console/route";
import { idleState } from "@/lib/utils/apiState";
import type { DashboardProps } from "@/types/console/dashboard";
import { RotateCcw } from "lucide-react";
import { AppSection } from "./AppSection";

export function Content({ dashboard }: DashboardProps) {
    const {
        data,
        route,
        app,
        auth,
        summaries,
        navigate,
        isWorkspace,
        openRollback,
        appsLoaded,
        appSearch,
        setAppSearch,
        openApp,
        digest,
        go,
    } = dashboard;

    if (isWorkspace)
        return (
            <ProductLayerTabPanel
                activeTab={route.tab}
                productState={data.product}
                operatorEmail={auth.email}
            />
        );
    if (route.tab === "analytics" && app)
        return (
            <OperatorAnalyticsPage
                key={app.id}
                apps={summaries.map((s) => ({ id: s.id, name: s.name }))}
                selectedAppId={app.id}
                onSelectApp={(appId) =>
                    appId
                        ? navigate({ ...HOME_ROUTE, appId, tab: "analytics" })
                        : navigate(HOME_ROUTE)
                }
                state={data.analytics[app.id] ?? idleState()}
                view={dashboard.view ?? buildAnalyticsView(data.analytics[app.id] ?? idleState())}
                canLoad={auth.signedIn}
                onRefresh={() => void data.loadAnalytics(app.id)}
                onOpenRollback={openRollback}
            />
        );
    if (!app && data.appsState.error && !appsLoaded) return <h1>Apps unavailable</h1>;
    if (!app)
        return (
            <AppsHome
                digests={dashboard.digests}
                apps={summaries}
                loading={!appsLoaded}
                search={appSearch}
                onSearch={setAppSearch}
                onSelectApp={openApp}
                isAdmin={auth.isAdmin}
            />
        );

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
            <AppHeader
                app={app}
                digest={digest}
                section={route.tab === "overview" ? undefined : SECTION_LABELS[route.tab]}
                actions={
                    route.tab === "overview" ? (
                        <Button
                            type="button"
                            variant="outline"
                            className="h-9 border-input bg-card text-foreground hover:bg-secondary"
                            onClick={() => go({ tab: "rollback" })}
                        >
                            <RotateCcw className="size-4" />
                            Roll back a patch
                        </Button>
                    ) : null
                }
            />
            <AppSection
                dashboard={dashboard}
                current={app}
            />
        </div>
    );
}
