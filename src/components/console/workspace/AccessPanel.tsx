import { CommandBlock } from "@/components/shared/commands/CommandBlock";
import { siteLinks } from "@/lib/config/links";
import type { AccessPanelProps } from "@/types/console/workspace/AccessPanel";
import { ArrowUpRight } from "lucide-react";

export function AccessPanel({ view }: AccessPanelProps) {
    return (
        <section className="workspace-commands">
            <h2>CLI commands</h2>
            <p>
                On Android, a patch reaches 100% of devices by default. Use{" "}
                <code>--rollout 10</code> to start with 10%. On iOS, omit <code>--rollout</code> to
                build without publishing.
            </p>
            {view.developerCommandRows.map(({ label, command }, index) => (
                <div key={index}>
                    <h3>{label}</h3>
                    <CommandBlock code={command} />
                </div>
            ))}
            <a
                className="site-link focus-ring"
                href={siteLinks.guide("cli")}
            >
                CLI reference <ArrowUpRight />
            </a>
        </section>
    );
}
