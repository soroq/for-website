import { CopyButton } from "@/components/shared/commands/CopyButton";

export function CommandBlock({ code }: { code: string }) {
    return (
        <div className="flex flex-col-reverse items-end gap-2 rounded-xl border border-border bg-muted p-2 sm:flex-row sm:items-start">
            <pre className="w-full min-w-0 p-2 sm:flex-1">
                <code className="block whitespace-pre-wrap font-mono text-[0.8rem] leading-6 text-foreground [overflow-wrap:anywhere]">
                    {code}
                </code>
            </pre>
            <CopyButton
                key={code}
                value={code}
            />
        </div>
    );
}
