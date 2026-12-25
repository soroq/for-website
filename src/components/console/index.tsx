"use client";

import { StateNotice } from "@/components/console/shared/notice/StateNotice";
import { ConsoleSidebar } from "@/components/console/shell/ConsoleSidebar";
import { ConsoleTopBar } from "@/components/console/shell/ConsoleTopBar";
import { CheckingSession } from "@/components/console/sign-in/CheckingSession";
import { SignInScreen } from "@/components/console/sign-in/SignInScreen";
import { isProductLayerTab } from "@/components/console/workspace/helpers/isProductLayerTab";
import { HOME_ROUTE } from "@/constants/console/route";
import { useDashboard } from "@/hooks/console/useDashboard";
import { useFreshness } from "@/hooks/console/useFreshness";
import { Content } from "./Content";

export function OperatorConsolePage() {
    const dashboard = useDashboard();

    const {
        auth,
        data,
        route,
        summaries,
        healthById,
        app,
        navigate,
        openApp,
        go,
        crumbs,
        inventoryError,
        missingApp,
    } = dashboard;

    const { stale, statusText } = useFreshness(data.loading, data.receivedAt);
    if (auth.checking) return <CheckingSession />;
    if (!auth.signedIn) return <SignInScreen auth={auth} />;

    return (
        <main className="operator-backdrop min-h-screen overflow-x-clip text-foreground">
            <section className="relative z-10 grid min-h-screen min-w-0 grid-cols-[minmax(0,1fr)] content-start lg:grid-cols-[260px_minmax(0,1fr)] lg:content-stretch">
                <ConsoleSidebar
                    apps={summaries}
                    appHealth={healthById}
                    selectedAppId={app?.id ?? ""}
                    operatorTab={route.tab}
                    operatorEmail={auth.email}
                    signedIn={auth.signedIn}
                    configReady={auth.configReady}
                    onGoHome={() => navigate(HOME_ROUTE)}
                    onSelectApp={openApp}
                    onSelectTab={(tab) =>
                        isProductLayerTab(tab) ? navigate({ ...HOME_ROUTE, tab }) : go({ tab })
                    }
                    onSignIn={() => void auth.signIn()}
                    onSignOut={() => {
                        void auth.signOut();
                        navigate(HOME_ROUTE, { replace: true });
                    }}
                />

                <div className="min-w-0 overflow-x-clip">
                    <ConsoleTopBar
                        crumbs={crumbs}
                        apiState={data.health.status}
                        statusText={statusText}
                        statusStale={stale}
                        canRefresh={auth.signedIn}
                        refreshing={data.loading}
                        onRefresh={data.refresh}
                    />

                    <section className="mx-auto grid min-w-0 max-w-[1180px] grid-cols-[minmax(0,1fr)] gap-6 px-4 py-6 sm:px-8 lg:py-8">
                        {inventoryError ? (
                            <StateNotice
                                tone="error"
                                message={`The control plane could not be read: ${inventoryError}`}
                            />
                        ) : null}
                        {missingApp ? (
                            <StateNotice
                                tone="warning"
                                message={`App ${route.appId} is not visible to ${auth.email}. Choose one of your apps.`}
                            />
                        ) : null}

                        <Content dashboard={dashboard} />
                    </section>
                </div>
            </section>
        </main>
    );
}
