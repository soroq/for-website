import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Brand } from "./Brand";
import { ThemeToggle } from "@/shared/ThemeToggle";
import { siteLinks } from "./siteLinks";
import { PatchStack } from "@/landing/patch-stack";
import { PRODUCT } from "@/lib/productConstants";
import "./entry.css";

export function EntryPage({ area, children }: { area?: "Console" | "CLI"; children: ReactNode }) {
  return (
    <div className="entry">
      <header>
        <div className="entry-width">
          <Brand area={area} />
          <ThemeToggle />
          <a href={siteLinks.docs} className="site-link focus-ring">
            Docs <ArrowUpRight />
          </a>
        </div>
      </header>
      <main className="entry-width">
        <div className="entry-copy">{children}</div>
        <PatchStack />
      </main>
      <footer>
        <div className="entry-width">
          <a className="focus-ring" href={siteLinks.home}>
            Soroq
          </a>
          <a className="focus-ring" href={siteLinks.guide("security-model")}>
            Security
          </a>
          <a className="focus-ring" href={siteLinks.guide("product-status")}>
            CLI {PRODUCT.cliVersion}
          </a>
        </div>
      </footer>
    </div>
  );
}
