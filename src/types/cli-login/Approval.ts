import type { LoginParams, Phase } from "@/types/cli-login";
import { type FirebaseAuthUser } from "@/types/console";

export type ApprovalProps = {
    mismatch: boolean;
    user: FirebaseAuthUser;
    params: LoginParams;
    handleSwitchAccount: () => Promise<void>;
    handleContinue: () => Promise<void>;
    phase: Phase;
    handleCancel: () => void;
};
