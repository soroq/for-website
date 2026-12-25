import type { LoginParams } from "@/types/cli-login";

export type SignInPromptProps = { params: LoginParams; handleSignIn: () => Promise<void> };
