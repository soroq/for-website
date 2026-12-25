import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Menu,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Wordmark } from "@/components/SoroqMark";
import { PRODUCT } from "@/lib/productConstants";
import { AndroidLogo, AppleLogo } from "./platform-logos";
import { PatchStack } from "./patch-stack";
import { Terrain } from "./terrain";
import "./shell.css";

const links = [
  ["How it works", "#how"],
  ["Safety", "#safety"],
  ["Compatibility", "#patches"],
  ["FAQ", "#faq"],
  ["Docs", PRODUCT.docsUrl],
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
              {href === PRODUCT.docsUrl && <ArrowUpRight size={15} />}
            </a>
          ))}
        </div>
        <div className="account">
          <a href={PRODUCT.consoleUrl}>Sign in</a>
          <a className="action compact" href="#start" onClick={() => setOpen(false)}>
            Get started <ArrowRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}

const features = [
  {
    Icon: ShieldCheck,
    label: "Signed patches",
    detail: "Every device checks the signature and build before running a patch.",
    href: PRODUCT.docsUrl + "security-model",
  },
  {
    Icon: SlidersHorizontal,
    label: "Staged rollouts",
    detail: "Start with a few devices and expand as you review launch reports.",
    href: "#how",
  },
  {
    Icon: RotateCcw,
    label: "Automatic rollback",
    detail: "If a patch fails to launch, the device restores the last working version.",
    href: "#safety",
  },
];

export function Hero() {
  return (
    <>
      <section className="intro" aria-label="Flutter updates">
        <Terrain />
        <div className="frame">
          <div className="pitch">
            <a className="version" href={PRODUCT.docsUrl + "product-status"}>
              <span /> Soroq CLI {PRODUCT.cliVersion} <ChevronRight size={14} />
            </a>
            <h1>
              Ship Flutter fixes
              <br />
              <em>over the air.</em>
            </h1>
            <p>
              Ship one store release with Soroq. Then send signed Dart fixes to a few devices, check the
              results, and roll out to everyone.
            </p>
            <div className="actions">
              <a className="action primary" href="#how">
                <Play size={15} fill="currentColor" /> Try the demo
              </a>
              <a className="action" href="#start">
                Install the CLI <ArrowRight size={17} />
              </a>
            </div>
            <div className="platforms">
              <a href={PRODUCT.docsUrl + "ios-quickstart"}>
                <AppleLogo className="size-4" /> iOS
              </a>
              <a href={PRODUCT.docsUrl + "android-quickstart"}>
                <AndroidLogo className="size-5" /> Android
              </a>
              <a href={PRODUCT.docsUrl + "product-status"}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M14 0h7L7 14l-3.5-3.5zM14 11h7l-6.5 6.5L21 24h-7l-6.5-6.5z" />
                </svg>
                Flutter {PRODUCT.flutterVersion}
              </a>
            </div>
          </div>
          <PatchStack />
        </div>
      </section>
      <div className="capabilities">
        <div className="frame">
          {features.map(({ Icon, label, detail, href }) => (
            <a className="feature" key={label} href={href}>
              <Icon size={25} strokeWidth={1.65} />
              <div>
                <strong>{label}</strong>
                <p>{detail}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
