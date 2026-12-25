export function OutputLine({ text }: { text: string }) {
    return (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-primary/10 bg-secondary/50 px-3.5 py-2.5">
            <span className="shrink-0 text-[0.8rem] leading-6 text-muted-foreground">Prints</span>
            <code className="min-w-0 font-mono text-[0.78rem] leading-6 text-foreground [overflow-wrap:anywhere]">
                {text}
            </code>
        </div>
    );
}
