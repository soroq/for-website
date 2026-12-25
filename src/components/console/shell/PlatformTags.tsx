import { platformLabel } from "@/components/console/shell/helpers/platformLabel";

export function PlatformTags({ platforms }: { platforms: string[] }) {
    if (!platforms.length) return null;

    return (
        <span className="flex shrink-0 gap-1">
            {platforms.map((platform) => (
                <span
                    key={platform}
                    className="rounded border border-border px-1.5 py-px text-[0.68rem] font-medium text-secondary-foreground"
                >
                    {platformLabel(platform)}
                </span>
            ))}
        </span>
    );
}
