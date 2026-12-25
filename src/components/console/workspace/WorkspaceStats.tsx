import { type ConsoleStat } from "@/types/console";

export function WorkspaceStats({ rows }: { rows: ConsoleStat[] }) {
    return (
        <dl className="workspace-details">
            {rows.map(({ label, helper, value }) => (
                <div key={label}>
                    <dt>
                        {label}
                        <span>{helper}</span>
                    </dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
