import { HealthDot } from "@/components/console/shell/HealthDot";
import { platformLabel } from "@/components/console/shell/helpers/platformLabel";
import { NavButton } from "@/components/console/shell/NavButton";
import { APP_NAV } from "@/constants/console/shell";
import type { AppNavItemProps } from "@/types/console/shell/AppNavItem";

export function AppNavItem({
    app,
    selected,
    health,
    activeAppTab,
    onSelectApp,
    onSelectTab,
}: AppNavItemProps) {
    return (
        <li className="min-w-0">
            <button
                type="button"
                aria-current={selected ? "true" : undefined}
                onClick={() => onSelectApp(app.id)}
                title={app.name !== app.id ? `${app.name} (${app.id})` : app.id}
                className={`focus-ring flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm transition ${
                    selected
                        ? "bg-secondary font-medium text-foreground"
                        : "text-secondary-foreground hover:bg-muted hover:text-foreground"
                }`}
            >
                <HealthDot health={health} />
                <span className="min-w-0 flex-1 truncate">{app.name}</span>
                {app.platforms.length ? (
                    <span className="shrink-0 text-[0.68rem] text-muted-foreground">
                        {app.platforms.map(platformLabel).join(" · ")}
                    </span>
                ) : null}
            </button>
            {selected ? (
                <div className="mb-1 ml-[0.8rem] mt-0.5 grid min-w-0 gap-px border-l border-border pl-2">
                    {APP_NAV.map((item) => (
                        <NavButton
                            key={item.key}
                            item={item}
                            active={activeAppTab === item.key}
                            onClick={() => onSelectTab(item.key)}
                        />
                    ))}
                </div>
            ) : null}
        </li>
    );
}
