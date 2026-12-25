import { platformName } from "@/components/console/helpers/model";
import { type Platform } from "@/types/console/model";

export function PlatformChips({ platforms }: { platforms: Platform[] }) {
    if (!platforms.length) return null;

    return (
        <span className="flex shrink-0 gap-1">
            {platforms.map((platform) => (
                <span
                    key={platform}
                    className="rounded border border-border px-1.5 py-px text-[0.68rem] font-medium text-secondary-foreground"
                >
                    {platformName(platform)}
                </span>
            ))}
        </span>
    );
}
