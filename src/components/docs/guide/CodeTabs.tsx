"use client";

import { CommandBlock } from "@/components/shared/commands/CommandBlock";
import { usePlatform } from "@/hooks/docs/usePlatform";
import { type DocSection } from "@/types/docs";

export function CodeTabs({ section }: { section: DocSection }) {
    const { platform, setPlatform, locked } = usePlatform();
    const tabs = section.codeTabs ?? [];
    const active = tabs.find((t) => t.platform === platform) ?? tabs[0];
    if (!active) return null;

    return (
        <div className="mt-4">
            <div className="mb-2 flex gap-1.5">
                {tabs.map((tab) => (
                    <button
                        key={tab.platform}
                        type="button"
                        aria-pressed={tab.platform === active.platform}
                        disabled={locked && tab.platform !== active.platform}
                        onClick={() => !locked && setPlatform(tab.platform)}
                        className={`focus-ring rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                            tab.platform === active.platform
                                ? "bg-foreground text-background"
                                : "bg-card text-muted-foreground hover:bg-accent"
                        }`}
                    >
                        {tab.label ?? tab.platform}
                    </button>
                ))}
            </div>
            <CommandBlock code={active.code} />
        </div>
    );
}
