import { HealthDot } from "@/components/console/shell/HealthDot";
import { PlatformTags } from "@/components/console/shell/PlatformTags";
import { CopyButton } from "@/components/shared/commands/CopyButton";
import { APP_HEALTH_TEXT } from "@/constants/console/shell";
import type { AppHeaderProps } from "@/types/console/shell/AppHeader";

export function AppHeader({ app, digest, section, actions }: AppHeaderProps) {
    return (
        <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <h1 className="min-w-0 truncate text-2xl font-semibold tracking-tight">
                        {section ?? app.name}
                    </h1>
                    {section ? null : <PlatformTags platforms={app.platforms} />}
                </div>
                <div className="mt-1.5 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    {section ? (
                        <span className="font-medium text-foreground">{app.name}</span>
                    ) : null}
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                        <span className="truncate font-mono text-xs">{app.id}</span>
                        <CopyButton
                            value={app.id}
                            label="Copy app id"
                        />
                    </span>
                    {app.owner ? <span className="truncate">Owner {app.owner}</span> : null}
                </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
                {section ? (
                    <span
                        className={`mr-2 inline-flex items-center gap-2 text-sm ${APP_HEALTH_TEXT[digest.health]}`}
                    >
                        <HealthDot health={digest.health} />
                        {digest.verdict}
                    </span>
                ) : null}
                {actions}
            </div>
        </div>
    );
}
