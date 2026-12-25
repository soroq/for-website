// Single source of truth for Soroq product constants surfaced on the website.
// Update these values here only; content/pages should import from this module.
// They follow docs/STATE.md of the engine repository: change both at every activation.
export const PRODUCT = {
  cliVersion: "v0.17.1",
  flutterVersion: "3.50.3",
  packages: { soroqFlutter: "0.3.6", soroqSdk: "0.1.7" },
  frontendId:
    "soroq-flutter-frontend-493b58a7-dada864b-d4ff8b68-private-state-r77-obfuscation-flavorch-multiabi-r4",
  androidToolchainId: "soroq-android-3.50.3-release-493b58a7_95122026-private_state-r77b_multiabi",
  iosToolchainId: "soroq-ios-3.50.3-release-493b58a7_95122026-private_state-r84_obfuscation",
  apiBaseUrl: "https://api.soroq.dev",
  hostedLoginUrl: "https://soroq.dev",
  consoleUrl: "https://console.soroq.dev/",
  docsUrl: "https://docs.soroq.dev/",
  installRepo: "https://github.com/soroq/install",
  installScriptUrl: "https://raw.githubusercontent.com/soroq/install/main/install.sh",
  installCommand: "curl -fsSL https://raw.githubusercontent.com/soroq/install/main/install.sh | sh",
  packageUrl: "https://pub.dev/packages/soroq_flutter",
} as const;

export type Product = typeof PRODUCT;

// Share exactly the same setup snippet between the quickstart and the homepage.
export const installCommand = `${PRODUCT.installCommand}
export PATH="$HOME/.soroq/bin:$PATH"
soroq version`;
