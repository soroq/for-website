export function Prose({ text }: { text: string }) {
    return text.split("`").map((part, i) =>
        i % 2 === 1 ? (
            <code
                key={i}
                className="rounded bg-secondary px-1 py-0.5 font-mono text-[0.88em] text-foreground [overflow-wrap:anywhere]"
            >
                {part}
            </code>
        ) : (
            part
        ),
    );
}
