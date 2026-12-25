import { type ReactNode } from "react";

export type ReadingPaneProps = {
    navigation: ReactNode;
    children: ReactNode;
    toc: { heading: string; anchor: string }[] | undefined;
    activeAnchor: string | undefined;
};
