import { Prose } from "@/components/docs/guide/Prose";
import { TONE } from "@/constants/docs/guide";
import { type DocCallout } from "@/types/docs";

export function Callout({ callout }: { callout: DocCallout }) {
    const t = TONE[callout.tone];
    const Icon = t.Icon;

    return (
        <div className={`flex gap-3 rounded-xl ${t.bg} px-4 py-3.5`}>
            <Icon className={`mt-0.5 size-4 shrink-0 ${t.icon}`} />
            <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">{callout.title ?? t.label}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    <Prose text={callout.body} />
                </p>
            </div>
        </div>
    );
}
