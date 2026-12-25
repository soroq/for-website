export function engineLabel(revision: string): string {
    if (!revision) return "";
    const tail = revision.split(".").pop() ?? revision;

    return tail || revision;
}
