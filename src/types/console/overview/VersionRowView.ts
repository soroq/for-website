import { type VersionRow } from "@/types/console/versions";

export type VersionRowViewProps = {
    row: VersionRow;
    split: boolean;
    loading: boolean;
    onOpen: () => void;
};
