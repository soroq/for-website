import type { NavButtonProps } from "@/types/console/shell/NavButton";

export function NavButton({ item, active, onClick }: NavButtonProps) {
    const Icon = item.icon;

    return (
        <button
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={onClick}
            className={`focus-ring flex w-full min-w-0 items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition ${
                active
                    ? "bg-accent font-medium text-brand"
                    : "text-secondary-foreground hover:bg-muted hover:text-foreground"
            }`}
        >
            <Icon className="size-4 shrink-0" />
            <span className="truncate">{item.label}</span>
        </button>
    );
}
