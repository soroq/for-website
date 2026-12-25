import { type NavItem } from "@/types/console/shell";

export type NavButtonProps = {
    item: NavItem;
    active: boolean;
    onClick: () => void;
};
