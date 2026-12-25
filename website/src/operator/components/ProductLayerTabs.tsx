import { ArrowUpRight } from "lucide-react";
import { CommandBlock } from "@/shared/primitives";
import { siteLinks } from "@/shared/siteLinks";
import { formatRecordText } from "../records";
import type { ApiState, ConsoleStat, JsonRecord, OperatorTab } from "../types";
import { buildProductReadinessView } from "../productReadiness";
import { StateNotice } from "./ConsolePrimitives";

const pages = {
  ownership: {
    title: "Access",
    guide: "authentication",
    link: "Sign-in guide",
  },
  developer: {
    title: "CLI setup",
    guide: "getting-started",
    link: "Setup guide",
  },
  billing: {
    title: "Plan",
    guide: "product-status",
    link: "Product status",
  },
  trust: {
    title: "Security",
    guide: "security-model",
    link: "Security model",
  },
};

export function isProductLayerTab(tab: OperatorTab): tab is keyof typeof pages {
  return Object.hasOwn(pages, tab);
}

function WorkspaceStats({ rows }: { rows: ConsoleStat[] }) {
  return (
    <dl className="workspace-details">
      {rows.map(({ label, helper, value }) => (
        <div key={label}>
          <dt>
            {label}
            <span>{helper}</span>
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProductLayerTabPanel({
  activeTab,
  productState,
  operatorEmail,
}: {
  activeTab: OperatorTab;
  productState: ApiState<JsonRecord>;
  operatorEmail: string;
}) {
  if (!isProductLayerTab(activeTab)) return null;
  const page = pages[activeTab];
  const view = buildProductReadinessView(productState.data);
  const loading = productState.status === "loading" || productState.status === "idle";
  const hasSnapshot = !!productState.data;

  return (
    <section className="workspace-page">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{page.title}</h1>
        <a className="site-link focus-ring" href={siteLinks.guide(page.guide)}>
          {page.link}
          <ArrowUpRight />
        </a>
      </div>
      {activeTab === "ownership" && (
        <p>
          Signed in as <strong>{operatorEmail}</strong>
        </p>
      )}
      {activeTab === "developer" && (
        <p>
          Install the <a href={siteLinks.guide("installation")}>Soroq CLI</a>, then run the commands you need
          from your Flutter project folder.
        </p>
      )}
      {activeTab === "billing" && (
        <p>Workspace usage reported by Soroq. Counts include only items that apply to your plan.</p>
      )}
      {activeTab === "trust" && (
        <p>Review sign-in and app access settings, release signatures and rollbacks.</p>
      )}

      {productState.error && (
        <StateNotice
          tone="error"
          message={
            hasSnapshot ? `Showing the last available data. ${productState.error}` : productState.error
          }
        />
      )}
      {!hasSnapshot && loading ? (
        <p role="status">Loading workspace…</p>
      ) : activeTab === "developer" ? (
        <section className="workspace-commands">
          <h2>CLI commands</h2>
          <p>
            On Android, a patch reaches 100% of devices by default. Use <code>--rollout 10</code> to start
            with 10%. On iOS, omit <code>--rollout</code> to build without publishing.
          </p>
          {view.developerCommandRows.map(({ label, command }, index) => (
            <div key={index}>
              <h3>{label}</h3>
              <CommandBlock code={command} />
            </div>
          ))}
          <a className="site-link focus-ring" href={siteLinks.guide("cli")}>
            CLI reference <ArrowUpRight />
          </a>
        </section>
      ) : !hasSnapshot ? (
        !productState.error && <p role="status">Workspace data is unavailable. Try refreshing.</p>
      ) : activeTab === "ownership" ? (
        <>
          <WorkspaceStats rows={view.ownershipRows} />
          {view.sampledOwnershipApps.length > 0 && (
            <section>
              <h2>App ownership sample</h2>
              <dl className="workspace-details">
                {view.sampledOwnershipApps.map((app, index) => (
                  <div key={index}>
                    <dt>
                      {formatRecordText(app, ["name", "display_name"], "App")}
                      <span className="font-mono">{formatRecordText(app, ["id", "app_id"], "")}</span>
                    </dt>
                    <dd>{formatRecordText(app, ["owner_email"], "No owner listed")}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </>
      ) : activeTab === "billing" ? (
        <WorkspaceStats rows={view.billingRows} />
      ) : (
        <>
          <WorkspaceStats rows={view.trustRows} />
          {view.domainRows.length > 0 && (
            <section>
              <h2>Service domains</h2>
              <dl className="workspace-details">
                {view.domainRows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd className="font-mono text-sm">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </>
      )}
    </section>
  );
}
