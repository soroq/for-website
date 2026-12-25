import { type ReactNode } from "react";

export type OverlayProps = {
    title: string;
    onDismiss: () => void;
    children: ReactNode;
    drawer?: boolean;
};
