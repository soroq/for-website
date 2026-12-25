import { siteLinks } from "@/shared/siteLinks";
import { useState } from "react";
import { ArrowUpRight, Terminal } from "lucide-react";
import { installCommand, PRODUCT } from "@/lib/productConstants";
import { CopyButton } from "@/shared/primitives";

const SETUP = [
  {
    title: "Install CLI",
    body: "Run this in a terminal, then add the PATH line to your shell profile to keep it across sessions.",
    code: installCommand,
    link: PRODUCT.installScriptUrl,
    label: "Inspect the installer",
  },
  {
    title: "Build tools",
    body: "Choose your target. Android builds work on Linux and macOS. For iOS, use a Mac with Xcode.",
    targets: [
      { label: "Android", code: "soroq setup android" },
      { label: "iOS", code: "soroq setup ios" },
      { label: "Android + iOS", code: "soroq setup --platforms=android,ios" },
    ],
    link: siteLinks.guide("installation"),
    label: "Installation guide",
  },
  {
    title: "Check app",
    body: "Run from your Flutter project. Init adds the package and config. Back up your signing seed before you ship.",
    code: "soroq init\nsoroq doctor",
    link: siteLinks.guide("soroq-yaml-reference"),
    label: "Files and signing seed",
  },
];

export function DevSequence() {
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState(0);
  const step = SETUP[index];
  const code = step.targets ? step.targets[target].code : step.code;
  return (
    <div className="setup-panel">
      <div className="step-list" role="group" aria-label="Setup steps">
        {SETUP.map(({ title }, i) => (
          <button key={title} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            {i + 1}. {title}
          </button>
        ))}
      </div>
      <div key={step.title} className="setup-detail">
        <p>{step.body}</p>
        <div className="setup-command">
          <div>
            {step.targets ? (
              <select
                aria-label="Build target"
                value={target}
                onChange={(event) => setTarget(Number(event.target.value))}
              >
                {step.targets.map(({ label }, i) => (
                  <option key={label} value={i}>
                    {label}
                  </option>
                ))}
              </select>
            ) : (
              <span>
                <Terminal size={16} /> Terminal
              </span>
            )}
            <CopyButton key={code} value={code} />
          </div>
          <pre>
            <code>{code}</code>
          </pre>
        </div>
        <a className="inline-link" href={step.link}>
          {step.label}
          <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
