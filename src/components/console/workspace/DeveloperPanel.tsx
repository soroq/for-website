import { formatRecordText } from "@/components/console/helpers/records";
import type { DeveloperPanelProps } from "@/types/console/workspace/DeveloperPanel";

export function DeveloperPanel({ view }: DeveloperPanelProps) {
    return (
        <section>
            <h2>App ownership sample</h2>
            <dl className="workspace-details">
                {view.sampledOwnershipApps.map((app, index) => (
                    <div key={index}>
                        <dt>
                            {formatRecordText(app, ["name", "display_name"], "App")}
                            <span className="font-mono">
                                {formatRecordText(app, ["id", "app_id"], "")}
                            </span>
                        </dt>
                        <dd>{formatRecordText(app, ["owner_email"], "No owner listed")}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
