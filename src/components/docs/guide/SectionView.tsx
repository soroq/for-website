import { Callout } from "@/components/docs/guide/Callout";
import { CodeTabs } from "@/components/docs/guide/CodeTabs";
import { EnvBlock } from "@/components/docs/guide/EnvBlock";
import { OutputLine } from "@/components/docs/guide/OutputLine";
import { Prose } from "@/components/docs/guide/Prose";
import { anchorFor } from "@/components/docs/helpers/registry";
import { CommandBlock } from "@/components/shared/commands/CommandBlock";
import { CODE_TERM } from "@/constants/docs/guide";
import { type DocSection } from "@/types/docs";
import { ArrowRight } from "lucide-react";

export function SectionView({ section }: { section: DocSection }) {
    const id = section.anchor || anchorFor(section.heading);

    return (
        <section
            id={id}
            className="scroll-mt-24 pt-10"
        >
            <h2 className="group relative">
                <a
                    href={`#${id}`}
                    className="focus-ring absolute -left-5 hidden text-coral opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 sm:inline"
                    aria-label={`Link to ${section.heading}`}
                >
                    #
                </a>
                {section.heading}
            </h2>
            {section.cwd ? (
                <p className="mt-1.5 text-[0.8rem] text-muted-foreground">
                    Run in the directory that holds pubspec.yaml
                </p>
            ) : null}
            {section.intro ? (
                <p className="mt-3 text-[0.95rem] leading-7 text-muted-foreground">
                    <Prose text={section.intro} />
                </p>
            ) : null}
            <Examples section={section} />{" "}
            {section.rows && section.rows.length > 0 ? (
                <div className="mt-4 overflow-hidden rounded-xl border border-primary/10 bg-card">
                    {section.rows.map((row, i) => (
                        <div
                            key={row.term}
                            className={`grid gap-1 px-4 py-3.5 sm:grid-cols-[0.4fr_1fr] sm:gap-4 ${i > 0 ? "border-t border-primary/10" : ""}`}
                        >
                            <span
                                className={`min-w-0 text-foreground [overflow-wrap:anywhere] ${CODE_TERM.test(row.term) ? "font-mono text-[0.8rem] font-medium leading-6" : "text-sm font-semibold leading-6"}`}
                            >
                                {row.term}
                            </span>
                            <span className="min-w-0 text-sm leading-6 text-muted-foreground [overflow-wrap:anywhere]">
                                <Prose text={row.detail} />
                            </span>
                        </div>
                    ))}
                </div>
            ) : null}
            {section.next ? (
                <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="size-3.5 text-coral" />
                    <span>
                        <span className="font-semibold text-foreground">Next:</span> {section.next}
                    </span>
                </p>
            ) : null}
            {section.callouts && section.callouts.length > 0 ? (
                <div className="mt-4 space-y-3">
                    {section.callouts.map((c) => (
                        <Callout
                            key={c.body}
                            callout={c}
                        />
                    ))}
                </div>
            ) : null}
        </section>
    );
}

function Examples({ section }: { section: DocSection }) {
    return (
        <>
            {" "}
            {section.env && section.env.length > 0 ? <EnvBlock env={section.env} /> : null}
            {section.commands && section.commands.length > 0 ? (
                <div className="mt-4 space-y-3">
                    {section.commands.map((code) => (
                        <CommandBlock
                            key={code}
                            code={code}
                        />
                    ))}
                </div>
            ) : null}
            {section.codeTabs && section.codeTabs.length > 0 ? (
                <CodeTabs section={section} />
            ) : null}
            {section.output ? <OutputLine text={section.output} /> : null}
        </>
    );
}
