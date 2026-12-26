import { AppNavItem } from "@/components/console/shell/AppNavItem";
import { NavButton } from "@/components/console/shell/NavButton";
import { SectionLabel } from "@/components/console/shell/SectionLabel";
import { WORKSPACE_NAV } from "@/constants/console/shell";
import { siteLinks } from "@/lib/config/links";
import type { NavigationProps } from "@/types/console/shell/Navigation";
import { ArrowUpRight, BookOpen, ChevronRight, LayoutGrid } from "lucide-react";

export function Navigation({
    selectTab,
    homeActive,
    setMenuOpen,
    onGoHome,
    apps,
    active,
    itemProps,
    inactive,
    inactiveOpen,
    setShowInactive,
    operatorTab,
}: NavigationProps) {
    return (
        <div className="workspace-items">
            <NavButton
                item={{ key: "overview", label: "All apps", icon: LayoutGrid }}
                active={homeActive}
                onClick={() => {
                    setMenuOpen(false);
                    onGoHome();
                }}
            />

            {apps.length ? (
                <>
                    <SectionLabel>Apps</SectionLabel>
                    <ul className="grid min-w-0 gap-px">
                        {active.map((app) => (
                            <AppNavItem
                                key={app.id}
                                {...itemProps(app)}
                            />
                        ))}
                    </ul>
                    {inactive.length ? (
                        <div className="mt-1">
                            <button
                                type="button"
                                aria-expanded={inactiveOpen}
                                onClick={() => setShowInactive((open) => !open)}
                                className="focus-ring flex w-full items-center gap-1.5 rounded-md px-2.5 py-1.5 text-left text-xs text-muted-foreground hover:text-foreground"
                            >
                                <ChevronRight
                                    className={`size-3.5 transition ${inactiveOpen ? "rotate-90" : ""}`}
                                    aria-hidden="true"
                                />
                                {inactive.length} inactive {inactive.length === 1 ? "app" : "apps"}
                            </button>
                            {inactiveOpen ? (
                                <ul className="grid min-w-0 gap-px">
                                    {inactive.map((app) => (
                                        <AppNavItem
                                            key={app.id}
                                            {...itemProps(app)}
                                        />
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    ) : null}
                </>
            ) : null}

            <SectionLabel>Workspace</SectionLabel>
            <div className="grid gap-px">
                {WORKSPACE_NAV.map((item) => (
                    <NavButton
                        key={item.key}
                        item={item}
                        active={operatorTab === item.key}
                        onClick={() => selectTab(item.key)}
                    />
                ))}
            </div>

            <a
                href={siteLinks.docs}
                className="focus-ring flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-secondary-foreground hover:bg-muted"
            >
                <BookOpen className="size-4" /> Documentation{" "}
                <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />
            </a>
        </div>
    );
}
