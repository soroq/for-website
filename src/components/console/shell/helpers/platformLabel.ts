export function platformLabel(platform: string) {
    const p = platform.toLowerCase();
    if (p.includes("ios")) return "iOS";
    if (p.includes("android")) return "Android";

    return platform;
}
