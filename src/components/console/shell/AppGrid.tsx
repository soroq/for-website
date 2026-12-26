import { pct } from "@/components/console/helpers/health";
import { DeliveryPulse } from "@/components/console/shell/DeliveryPulse";
import { HealthDot } from "@/components/console/shell/HealthDot";
import { latestBuild } from "@/components/console/shell/helpers/latestBuild";
import { PlatformTags } from "@/components/console/shell/PlatformTags";
import { APP_HEALTH_TEXT } from "@/constants/console/shell";
import type { AppGridProps } from "@/types/console/shell/AppGrid";
import { ArrowUpRight } from "lucide-react";

export function AppGrid({ shown, digests, onSelectApp }: AppGridProps) {
    return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            {shown.map((app) => {
                const d = digests.get(app.id);
                if (!d) return null;
                const build = latestBuild(app);

                return (
                    <button
                        key={app.id}
                        type="button"
                        onClick={() => onSelectApp(app.id)}
                        className={`focus-ring group grid min-w-0 content-between gap-5 rounded-lg border bg-card p-5 text-left transition-colors hover:border-input hover:bg-muted/50 ${
                            d.health === "failing" ? "border-[#c0392b]/50" : "border-border"
                        }`}
                    >
                        <div className="flex min-w-0 items-start justify-between gap-3">
                            <div className="min-w-0">
                                <div className="flex min-w-0 items-center gap-2">
                                    <span className="truncate text-base font-semibold">
                                        {app.name}
                                    </span>
                                    <PlatformTags platforms={app.platforms} />
                                </div>
                                {app.name !== app.id ? (
                                    <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
                                        {app.id}
                                    </p>
                                ) : null}
                            </div>
                            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:text-foreground" />
                        </div>
                        {d.patches ? (
                            <DeliveryPulse
                                rows={d.pulse}
                                size="sm"
                            />
                        ) : null}
                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
                            <p
                                className={`flex min-w-0 items-center gap-2 text-sm font-medium ${APP_HEALTH_TEXT[d.health]}`}
                            >
                                <HealthDot health={d.health} />
                                <span>{d.verdict}</span>
                            </p>
                            {build ? (
                                <p className="text-xs text-muted-foreground">
                                    <span className="font-semibold text-foreground">
                                        {build.version}
                                    </span>{" "}
                                    on{" "}
                                    <span className="font-semibold text-foreground">
                                        {build.devices.toLocaleString("en-US")}
                                    </span>{" "}
                                    phones
                                </p>
                            ) : null}
                            {d.patches && d.health !== "loading" && d.health !== "unknown" ? (
                                <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                    <span>
                                        <span className="font-semibold text-foreground">
                                            {pct(d.successRate)}
                                        </span>{" "}
                                        booted cleanly
                                    </span>
                                    <span>
                                        <span className="font-semibold text-foreground">
                                            {d.patches}
                                        </span>{" "}
                                        {d.patches === 1 ? "patch" : "patches"}
                                    </span>
                                </p>
                            ) : null}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
