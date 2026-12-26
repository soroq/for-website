export function Absent({ title = "No figure yet" }: { title?: string }) {
    return (
        <span
            className="text-muted-foreground"
            title={title}
        >
            —
        </span>
    );
}
