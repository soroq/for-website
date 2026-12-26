import { activeShares } from "@/components/console/helpers/versions";
import { SHARE_TONES } from "@/constants/console/overview";
import { type VersionRow } from "@/types/console/versions";

export function Adoption({ versions }: { versions: VersionRow[] }) {
    const shares = activeShares(versions);
    if (!shares) return null;
    const active = versions.filter((v) => (v.installs?.active24h ?? 0) > 0);
    const latest = active[0];
    const shown = active.slice(0, 3);
    const rest = active.slice(3);
    const restShare = rest.reduce((sum, v) => sum + (shares.get(v.key) ?? 0), 0);

    const segments = [
        ...shown.map((v, i) => ({
            key: v.key,
            label: v.version + (v.disambiguator ? ` (${v.disambiguator})` : ""),
            share: shares.get(v.key) ?? 0,
            tone: SHARE_TONES[i],
        })),
        ...(rest.length
            ? [
                  {
                      key: "rest",
                      label: `${rest.length} older`,
                      share: restShare,
                      tone: SHARE_TONES[3],
                  },
              ]
            : []),
    ];

    const latestShare = shares.get(latest.key) ?? 0;

    return (
        <section className="rounded-lg border border-border bg-card p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-sm text-secondary-foreground">
                    <span className="font-semibold text-foreground">{latest.version}</span> is on
                    about{" "}
                    <span className="font-semibold text-foreground">
                        {Math.round(latestShare * 100)}%
                    </span>{" "}
                    of the phones that opened the app in the last 24 hours.
                </p>
                <p
                    className="text-xs text-muted-foreground"
                    title="A phone that updated today is counted on both versions, so shares are approximate."
                >
                    Approximate
                </p>
            </div>
            <div
                className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-secondary"
                role="img"
                aria-label="Share of today's phones by version"
            >
                {segments.map((s) => (
                    <span
                        key={s.key}
                        className={`${s.tone} h-full`}
                        style={{ width: `${Math.max(s.share * 100, s.share > 0 ? 0.6 : 0)}%` }}
                    />
                ))}
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-secondary-foreground">
                {segments.map((s) => (
                    <li
                        key={s.key}
                        className="flex items-center gap-1.5"
                    >
                        <span className={`size-2 rounded-full ${s.tone}`} />
                        {s.label}
                        <span className="tabular-nums text-muted-foreground">
                            {Math.round(s.share * 100)}%
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
