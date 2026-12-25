import { ArrowRight } from "lucide-react";
import { StackPrint } from "@/shared/StackPrint";
import { CommandBlock } from "@/shared/primitives";
import { PRODUCT, installCommand } from "@/lib/productConstants";
import { DocsShell } from "@/docs/DocsLayout";
import { navModel } from "@/docs/registry";
import { AndroidLogo, AppleLogo } from "@/landing/platform-logos";

export function DocsHome() {
  return (
    <DocsShell activeSlug="">
      <div className="docs-home">
        <section className="guide-intro">
          <div>
            <h1>Soroq documentation</h1>
            <p>
              Build your first Flutter release, send a Dart patch, and check how it runs on your users’
              devices.
            </p>
            <a href="/getting-started" className="ink-button focus-ring">
              Get started <ArrowRight size={17} />
            </a>
          </div>
          <StackPrint decorative />
        </section>
        <div className="platform-guides">
          <a href="/android-quickstart" className="focus-ring">
            <AndroidLogo className="size-6" /> Android guide <ArrowRight size={17} />
          </a>
          <a href="/ios-quickstart" className="focus-ring">
            <AppleLogo className="size-5" /> iOS guide <ArrowRight size={17} />
          </a>
        </div>
        <section className="install-guide">
          <h2>Install the CLI</h2>
          <p>For macOS and Linux. You can set up your project before you sign in.</p>
          <CommandBlock code={installCommand} />
          <p className="docs-version">
            <a href="/product-status">
              CLI {PRODUCT.cliVersion} · Flutter {PRODUCT.flutterVersion}
            </a>
            <a href={PRODUCT.installScriptUrl}>Inspect the installer</a>
          </p>
        </section>
        {navModel().map((group) => (
          <section className="guide-list" key={group.group}>
            <h2>{group.group}</h2>
            <ul>
              {group.pages.map((p) => (
                <li key={p.slug}>
                  <a href={"/" + p.slug} className="focus-ring">
                    <span>{p.title}</span>
                    <span>{p.summary}</span>
                    <ArrowRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </DocsShell>
  );
}
