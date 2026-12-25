import type { Dispatch, SetStateAction } from "react";

export type DocsHeaderProps = {
    setDrawer: Dispatch<SetStateAction<boolean>>;
    setSearch: Dispatch<SetStateAction<boolean>>;
};
