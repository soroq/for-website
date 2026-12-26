export type LabelFilterProps = {
    label: "Version" | "Channel";
    value: string;
    onChange: (value: string) => void;
    options: string[];
};
