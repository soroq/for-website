import { PRODUCT } from "@/lib/config/product";

export const metadata = {
    title: "Soroq | Over-the-air updates for Flutter",
    description:
        "Ship signed Dart fixes to Flutter apps on Android and iOS. Try a staged rollout and roll it back in the interactive Soroq demo.",
    alternates: { canonical: PRODUCT.hostedLoginUrl + "/" },
};

export { default } from "@/components/landing";
