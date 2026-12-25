import { PRODUCT } from "@/lib/config/product";

export const metadata = {
    title: "Soroq | Docs",
    description:
        "Soroq docs: install the CLI, build a store release, publish a patch for Android and iOS, and roll it back.",
    alternates: { canonical: PRODUCT.docsUrl },
};

export { DocsHome as default } from "@/components/docs";
