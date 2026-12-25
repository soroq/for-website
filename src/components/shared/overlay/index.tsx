"use client";

import type { OverlayProps } from "@/types/shared/overlay/Overlay";
import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";

export function Overlay({ title, onDismiss, children, drawer = false }: OverlayProps) {
    const ref = useRef<HTMLDialogElement>(null);
    useLayoutEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        dialog.showModal();
        dialog.querySelector<HTMLElement>("[data-initial-focus]")?.focus();

        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={ref}
            aria-label={title}
            className={drawer ? "sheet drawer" : "sheet"}
            onCancel={(event) => {
                event.preventDefault();
                onDismiss();
            }}
            onPointerDown={(event) => {
                if (event.target === event.currentTarget) onDismiss();
            }}
        >
            <div>
                {drawer && (
                    <div className="sheet-heading">
                        <span>{title}</span>
                        <button
                            type="button"
                            className="focus-ring"
                            onClick={onDismiss}
                            aria-label="Close navigation"
                        >
                            <X size={19} />
                        </button>
                    </div>
                )}
                {children}
            </div>
        </dialog>
    );
}
