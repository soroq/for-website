import type { Dispatch, SetStateAction } from "react";

export type RolloutControlsProps = {
    ios: boolean;
    pending: boolean;
    applied: boolean;
    setIos: Dispatch<SetStateAction<boolean>>;
    percent: number;
    setPercent: Dispatch<SetStateAction<number>>;
};
