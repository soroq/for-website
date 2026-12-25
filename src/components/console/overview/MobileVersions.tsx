import { formatCount, formatDateTime } from "@/components/console/helpers/model";
import { PlatformChips } from "@/components/console/shared/PlatformChips";
import type { MobileVersionsProps } from "@/types/console/overview/MobileVersions";
import { ChevronRight } from "lucide-react";

export function MobileVersions({ versions, onOpenVersion }: MobileVersionsProps) {
    return (
        <ul className="grid gap-2 sm:hidden">
            {versions.map((v) => (
                <li key={v.key}>
                    <button
                        type="button"
                        onClick={() => onOpenVersion(v)}
                        className="focus-ring w-full rounded-lg border border-border bg-card p-4 text-left"
                    >
                        <span className="flex items-center gap-2">
                            <span className="font-semibold">{v.version}</span>
                            {v.disambiguator ? (
                                <span className="font-mono text-[0.7rem] text-muted-foreground">
                                    {v.disambiguator}
                                </span>
                            ) : null}
                            <PlatformChips platforms={v.platforms} />
                            <ChevronRight
                                className="ml-auto size-4 text-muted-foreground"
                                aria-hidden="true"
                            />
                        </span>
                        {v.installs ? (
                            <span className="mt-2 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                                <span>
                                    <span className="block text-base font-semibold tabular-nums text-foreground">
                                        {formatCount(v.installs.total)}
                                    </span>
                                    phones
                                </span>
                                {v.installs.split ? (
                                    <>
                                        <span>
                                            <span className="block text-base tabular-nums text-foreground">
                                                {formatCount(v.installs.android?.devices ?? 0)}
                                            </span>
                                            Android
                                        </span>
                                        <span>
                                            <span className="block text-base tabular-nums text-foreground">
                                                {formatCount(v.installs.ios?.devices ?? 0)}
                                            </span>
                                            iOS
                                        </span>
                                    </>
                                ) : null}
                            </span>
                        ) : (
                            <span className="mt-1 block text-xs text-muted-foreground">
                                No phone has checked in yet
                            </span>
                        )}
                        <span className="mt-2 block text-xs text-muted-foreground">
                            {v.patches.total
                                ? `${v.patches.live} live ${v.patches.live === 1 ? "patch" : "patches"}`
                                : "No patches"}{" "}
                            · Registered {formatDateTime(v.registeredAt)}
                        </span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
