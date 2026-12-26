import { formatDateTime, platformName } from "@/components/console/helpers/model";
import { patchCount } from "@/components/console/releases/helpers/patchCount";
import type { MobileReleasesProps } from "@/types/console/releases/MobileReleases";
import { ChevronRight } from "lucide-react";

export function MobileReleases({ versions, patchRows, onOpenRelease }: MobileReleasesProps) {
    return (
        <ul aria-label="Releases">
            {versions.map((v) => (
                <li key={v.key}>
                    <h2 className="flex flex-wrap items-center gap-2 bg-muted px-4 py-2.5 text-sm font-semibold">
                        {v.version}
                        {v.disambiguator && (
                            <span className="font-mono text-xs font-normal">{v.disambiguator}</span>
                        )}
                        {v.channel !== "stable" && (
                            <span className="font-normal">{v.channel} channel</span>
                        )}
                    </h2>
                    {v.releases.map((release) => {
                        const count = patchCount(patchRows, release.id);

                        return (
                            <button
                                key={release.id}
                                type="button"
                                onClick={() => onOpenRelease(release.id)}
                                className="focus-ring flex w-full items-center gap-4 border-t border-border p-4 text-left hover:bg-muted"
                            >
                                <span className="min-w-0 flex-1">
                                    <span className="flex flex-wrap justify-between gap-1 text-sm font-medium">
                                        {platformName(release.platform, release.platformRaw)}
                                        <span>
                                            {count} {count === 1 ? "patch" : "patches"}
                                        </span>
                                    </span>
                                    <span className="my-1 block truncate font-mono text-xs">
                                        {release.id}
                                    </span>
                                    <span className="block text-xs text-muted-foreground">
                                        {formatDateTime(release.createdAt)}
                                    </span>
                                </span>
                                <ChevronRight
                                    size={16}
                                    aria-hidden="true"
                                />
                            </button>
                        );
                    })}
                </li>
            ))}
        </ul>
    );
}
