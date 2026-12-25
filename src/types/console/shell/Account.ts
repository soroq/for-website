export type AccountProps = {
    operatorEmail: string;
    signedIn: boolean;
    onSignOut: () => void;
    onSignIn: () => void;
    configReady: boolean;
};
