import { DocsLayout } from "@/components/docs/guide";
import { docRegistry, pageBySlug } from "@/components/docs/helpers/registry";
import { PRODUCT } from "@/lib/config/product";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
    return docRegistry.map(({ slug }) => ({ slug }));
}

async function guide(params: PageProps<"/[slug]">["params"]) {
    return pageBySlug((await params).slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
    const page = await guide(params);

    return {
        title: page.title + " | Soroq docs",
        description: page.summary,
        alternates: { canonical: PRODUCT.docsUrl + page.slug },
    };
}

export default async function Guide({ params }: PageProps<"/[slug]">) {
    return <DocsLayout page={await guide(params)} />;
}
