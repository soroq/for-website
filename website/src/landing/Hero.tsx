import { ThemeToggle } from "@/shared/ThemeToggle";
import { siteLinks } from "@/shared/siteLinks";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CirclePlay, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/SoroqMark";
import { PRODUCT } from "@/lib/productConstants";
import { AndroidLogo, AppleLogo } from "./platform-logos";
import { PatchStack } from "./patch-stack";
import "./shell.css";

const links = [
  ["How it works", "#how"],
  ["Compatibility", "#patches"],
  ["FAQ", "#faq"],
  ["Docs", siteLinks.docs],
];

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
      <a className="skip" href="#main">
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
        <a href="/" className="wordmark">
          <Wordmark />
        </a>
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
        <div id="navigation" className={open ? "links expanded" : "links"}>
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
          <a className="action compact" href={siteLinks.console}>
            Sign in <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="intro" aria-label="Flutter updates">
      <div className="frame">
        <div className="pitch">
          <h1>
            Ship Flutter fixes
            <br />
            over the air.
          </h1>
          <p>Send signed Dart updates to iOS and Android without waiting for another store release.</p>
          <div className="actions">
            <a className="action primary" href="#start">
              Get started <ArrowRight size={18} />
            </a>
            <a className="action try" href="#how">
              <CirclePlay size={19} strokeWidth={1.65} /> Try the demo
            </a>
          </div>
          <div className="platforms">
            <a href={siteLinks.guide("ios-quickstart")}>
              <AppleLogo className="size-4" /> iOS
            </a>
            <a href={siteLinks.guide("android-quickstart")}>
              <AndroidLogo className="size-5" /> Android
            </a>
            <a href={siteLinks.guide("product-status")}>Flutter {PRODUCT.flutterVersion}</a>
          </div>
        </div>
        <PatchStack />
      </div>
    </section>
  );
}
