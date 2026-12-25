import { type PatchRow } from "@/types/console/patches";

export type PatchPickerProps = {
    patchId: string;
    onChoose: (patchId: string) => void;
    choices: PatchRow[];
    chosen: PatchRow | null;
};
