import { useLayoutEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import "./overlay.css";

/** A native modal keeps focus inside search or navigation and restores it on close. */
export function Overlay({
  title,
  onDismiss,
  children,
  drawer = false,
}: {
  title: string;
  onDismiss: () => void;
  children: ReactNode;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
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
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div>
        {drawer && (
          <div className="sheet-heading">
            <span>{title}</span>
            <button type="button" className="focus-ring" onClick={onDismiss} aria-label="Close navigation">
              <X size={19} />
            </button>
          </div>
        )}
        {children}
      </div>
    </dialog>
  );
}
