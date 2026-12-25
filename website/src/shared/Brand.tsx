import { Wordmark } from "@/components/SoroqMark";
import { siteLinks } from "./siteLinks";
import "./brand.css";

type Area = "Docs" | "Console" | "CLI";

export function Brand({ area }: { area?: Area }) {
  const href = area === "Docs" ? siteLinks.docs : area === "Console" ? siteLinks.console : undefined;
  return (
    <div className="product-brand">
      <a href={siteLinks.home} className="focus-ring" aria-label="Soroq home">
        <Wordmark />
      </a>
      {area &&
        (href ? (
          <a className="focus-ring" href={href}>
            {area}
          </a>
        ) : (
          <span>{area}</span>
        ))}
    </div>
  );
}
