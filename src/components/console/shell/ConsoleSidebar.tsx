import { isAppTab } from "@/components/console/shell/helpers/isAppTab";
import { Brand } from "@/components/shared/brand";
import { Overlay } from "@/components/shared/overlay";
import { ThemeToggle } from "@/components/shared/theme";
import { type OperatorTab } from "@/types/console";
import { type AppSummary } from "@/types/console/shell";
import type { ConsoleSidebarProps } from "@/types/console/shell/ConsoleSidebar";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Account } from "./Account";
import { Navigation } from "./Navigation";

export function ConsoleSidebar({
    apps,
    appHealth,
    selectedAppId,
    operatorTab,
    operatorEmail,
    signedIn,
    configReady,
    onGoHome,
    onSelectApp,
    onSelectTab,
    onSignIn,
    onSignOut,
}: ConsoleSidebarProps) {
    const homeActive = !selectedAppId && isAppTab(operatorTab);
    const activeAppTab = operatorTab === "health" ? "patches" : operatorTab;
    const active = apps.filter((app) => !app.inactive);
    const inactive = apps.filter((app) => app.inactive);
    const [showInactive, setShowInactive] = useState(false);

    const inactiveOpen = showInactive || inactive.some((app) => app.id === selectedAppId);
    const [menuOpen, setMenuOpen] = useState(false);

    function selectTab(tab: OperatorTab) {
        setMenuOpen(false);
        onSelectTab(tab);
    }

    const itemProps = (app: AppSummary) => ({
        app,
        selected: app.id === selectedAppId,
        health: appHealth[app.id] ?? "loading",
        activeAppTab,
        onSelectApp: (id: string) => {
            setMenuOpen(false);
            onSelectApp(id);
        },
        onSelectTab: selectTab,
    });

    const navigation = (
        <nav
            className="workspace-links"
            aria-label="Console"
        >
            <Navigation
                selectTab={selectTab}
                homeActive={homeActive}
                setMenuOpen={setMenuOpen}
                onGoHome={onGoHome}
                apps={apps}
                active={active}
                itemProps={itemProps}
                inactive={inactive}
                inactiveOpen={inactiveOpen}
                setShowInactive={setShowInactive}
                operatorTab={operatorTab}
            />

            <Account
                operatorEmail={operatorEmail}
                signedIn={signedIn}
                onSignOut={onSignOut}
                onSignIn={onSignIn}
                configReady={configReady}
            />
        </nav>
    );

    return (
        <aside className="operator-sidebar flex min-w-0 flex-col border-b border-border px-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r lg:pb-4">
            <div className="workspace-brand">
                <button
                    type="button"
                    aria-label="Open navigation"
                    aria-haspopup="dialog"
                    className="focus-ring -ml-2 rounded-md p-2 hover:bg-muted lg:hidden"
                    onClick={() => setMenuOpen(true)}
                >
                    <Menu size={20} />
                </button>
                <Brand area="Console" />
                <ThemeToggle />
            </div>
            <div className="hidden min-h-0 flex-1 flex-col lg:flex">{navigation}</div>
            {menuOpen && (
                <Overlay
                    drawer
                    title="Console"
                    onDismiss={() => setMenuOpen(false)}
                >
                    {navigation}
                </Overlay>
            )}
        </aside>
    );
}
