"use client";

import { Wordmark } from "@/components/shared/brand/marks/Wordmark";
import { ThemeToggle } from "@/components/shared/theme";
import { links } from "@/constants/landing/hero";
import { siteLinks } from "@/lib/config/links";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Header() {
    const [open, setOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);
    const [current, setCurrent] = useState("");
    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>(".site main > section[id]");

        function trackSection() {
            const marker = Math.min(window.innerHeight * 0.36, 310);

            const active = Array.from(sections).find((section) => {
                const bounds = section.getBoundingClientRect();

                return bounds.top <= marker && bounds.bottom > marker;
            });

            setCurrent(active ? "#" + active.id : "");
        }

        trackSection();
        window.addEventListener("scroll", trackSection, { passive: true });
        window.addEventListener("resize", trackSection);

        return () => {
            window.removeEventListener("scroll", trackSection);
            window.removeEventListener("resize", trackSection);
        };
    }, []);

    return (
        <header className="mast">
            <a
                className="skip"
                href="#main"
            >
                Skip to content
            </a>
            <nav
                aria-label="Main"
                className="frame"
                onKeyDown={(event) => {
                    if (event.key === "Escape" && open) {
                        setOpen(false);
                        toggle.current?.focus();
                    }
                }}
                onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
                }}
            >
                <Link
                    prefetch={false}
                    href="/"
                    className="wordmark"
                >
                    <Wordmark />
                </Link>
                <button
                    ref={toggle}
                    className="toggle"
                    aria-expanded={open}
                    aria-controls="navigation"
                    aria-label="Toggle navigation"
                    onClick={() => setOpen(!open)}
                    onPointerDown={() => toggle.current?.focus()}
                >
                    {open ? <X /> : <Menu />}
                </button>
                <div
                    id="navigation"
                    className={open ? "links expanded" : "links"}
                >
                    {links.map(([label, href]) => (
                        <a
                            key={label}
                            href={href}
                            aria-current={current === href ? "location" : undefined}
                            onClick={() => setOpen(false)}
                        >
                            {label}
                            {href === siteLinks.docs && <ArrowUpRight size={15} />}
                        </a>
                    ))}
                </div>
                <div className="account">
                    <ThemeToggle />
                    <a
                        className="action compact"
                        href={siteLinks.console}
                    >
                        Sign in <ArrowUpRight size={16} />
                    </a>
                </div>
            </nav>
        </header>
    );
}
