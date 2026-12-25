import { Prose } from "@/components/docs/guide/Prose";
import { CommandBlock } from "@/components/shared/commands/CommandBlock";
import { ORIGIN_LABEL } from "@/constants/docs/guide";
import { type DocEnvVar } from "@/types/docs";

export function EnvBlock({ env }: { env: DocEnvVar[] }) {
    const script = env.map((e) => `export ${e.name}=${e.example}`).join("\n");

    return (
        <div className="mt-4 space-y-3">
            <CommandBlock code={script} />
            <div className="overflow-hidden rounded-xl border border-primary/10 bg-card">
                {env.map((e, i) => {
                    const o = ORIGIN_LABEL[e.origin];

                    return (
                        <div
                            key={e.name}
                            className={`grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4 ${i > 0 ? "border-t border-primary/10" : ""}`}
                        >
                            <div className="flex flex-col gap-1">
                                <code className="font-mono text-[0.72rem] font-semibold text-foreground">
                                    {e.name}
                                </code>
                                <span className={`text-xs ${o.cls}`}>{o.text}</span>
                            </div>
                            <span className="text-sm leading-6 text-muted-foreground">
                                <Prose text={e.note} />
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
