import { default as androidQuickstart } from "@/constants/docs/android-quickstart";
import { default as authentication } from "@/constants/docs/authentication";
import { default as beforeYouBegin } from "@/constants/docs/before-you-begin";
import { default as cli } from "@/constants/docs/cli";
import { default as compatibilityLimitations } from "@/constants/docs/compatibility-limitations";
import { default as gettingStarted } from "@/constants/docs/getting-started";
import { default as installation } from "@/constants/docs/installation";
import { default as iosQuickstart } from "@/constants/docs/ios-quickstart";
import { default as productStatus } from "@/constants/docs/product-status";
import { NAV_GROUPS } from "@/constants/docs/registry";
import { default as securityModel } from "@/constants/docs/security-model";
import { default as soroqYamlReference } from "@/constants/docs/soroq-yaml-reference";
import { default as troubleshooting } from "@/constants/docs/troubleshooting";
import { default as whatIsSoroq } from "@/constants/docs/what-is-soroq";
import { type DocPage } from "@/types/docs";

export function anchorFor(heading: string): string {
    return heading
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export const pages: DocPage[] = [
    whatIsSoroq,
    beforeYouBegin,
    gettingStarted,
    installation,
    authentication,
    androidQuickstart,
    iosQuickstart,
    cli,
    soroqYamlReference,
    compatibilityLimitations,
    securityModel,
    productStatus,
    troubleshooting,
];

export const docRegistry: DocPage[] = pages;

export function pageBySlug(slug: string): DocPage | undefined {
    return docRegistry.find((p) => p.slug === slug);
}

export function orderedPages(): DocPage[] {
    const groupOrder = new Map(NAV_GROUPS.map((g) => [g.label, g.order]));

    return [...docRegistry].sort((a, b) => {
        const ga = groupOrder.get(a.group) ?? 99;
        const gb = groupOrder.get(b.group) ?? 99;

        return ga !== gb ? ga - gb : a.order - b.order;
    });
}

export function prevNext(slug: string): {
    prev?: DocPage;
    next?: DocPage;
} {
    const ordered = orderedPages();
    const i = ordered.findIndex((p) => p.slug === slug);
    if (i === -1) return {};

    return { prev: ordered[i - 1], next: ordered[i + 1] };
}

export function navModel(): { group: string; pages: DocPage[] }[] {
    return [...NAV_GROUPS]
        .sort((a, b) => a.order - b.order)
        .map((g) => ({
            group: g.label,
            pages: docRegistry.filter((p) => p.group === g.label).sort((a, b) => a.order - b.order),
        }))
        .filter((g) => g.pages.length > 0);
}
