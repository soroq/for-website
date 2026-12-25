import { PRODUCT } from "@/lib/config/product";

export const API = PRODUCT.apiBaseUrl;

export const FLUTTER = PRODUCT.flutterVersion;

export const BACK_UP_SEED =
    "Copy `.soroq/manifest_signing_key.seed` into a password manager or a secret store now. It signs your iOS patches and rollbacks, it exists only on this machine, and Soroq has no copy. Without it you can no longer patch or roll back the iOS builds you have already shipped. Never commit it.";
