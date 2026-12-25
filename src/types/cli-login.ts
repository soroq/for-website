export type LoginParams = {
    redirectUri: string;
    state: string;
    codeChallenge: string;
    codeChallengeMethod: string;
    api: string;
    emailHint: string;
};

export type Phase = "loading" | "signed_out" | "signed_in" | "authorizing" | "redirecting";
