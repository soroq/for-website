"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
    return (
        <button
            type="button"
            className="theme-switch focus-ring"
            onClick={() => window.dispatchEvent(new Event("soroq:toggle-theme"))}
        >
            <span
                className="show-on-light"
                title="Switch to dark mode"
            >
                <Moon
                    size={18}
                    aria-hidden="true"
                />
                <span className="sr-only">Switch to dark mode</span>
            </span>
            <span
                className="show-on-dark"
                title="Switch to light mode"
            >
                <Sun
                    size={19}
                    aria-hidden="true"
                />
                <span className="sr-only">Switch to light mode</span>
            </span>
        </button>
    );
}
