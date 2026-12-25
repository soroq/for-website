export function sameEmail(a: string | null | undefined, b: string | null | undefined): boolean {
    return (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();
}
