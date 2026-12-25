import { PRODUCT } from "@/lib/config/product";

export const metadata = {
    title: "Soroq | Console",
    description:
        "Sign in to the Soroq console to see your releases, patches, rollouts and device reports.",
    alternates: { canonical: PRODUCT.consoleUrl },
    robots: { index: false },
};

export { OperatorConsolePage as default } from "@/components/console";
