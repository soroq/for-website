"use client";

import { Toaster } from "react-hot-toast";

export function Notifications() {
    return (
        <Toaster
            position="bottom-center"
            toastOptions={{
                duration: 2600,
                style: {
                    background: "var(--card)",
                    color: "var(--foreground)",
                    border: "1px solid var(--border)",
                },
            }}
        />
    );
}
