import { FAQ } from "@/constants/landing";
import { siteLinks } from "@/lib/config/links";
import { ArrowUpRight, Plus } from "lucide-react";

export function Questions() {
    return (
        <section
            className="block-section frame questions"
            id="faq"
        >
            <div>
                <h2>Common questions</h2>
                <a
                    className="inline-link"
                    href={siteLinks.guide("before-you-begin")}
                >
                    Check requirements <ArrowUpRight size={16} />
                </a>
            </div>
            <div>
                {FAQ.map(({ q, a, link }) => (
                    <details key={q}>
                        <summary>
                            {q}
                            <Plus
                                aria-hidden
                                size={20}
                            />
                        </summary>
                        <p>
                            {a}
                            {link && (
                                <>
                                    <br />
                                    <a
                                        href={link.href}
                                        className="inline-link"
                                    >
                                        {link.label}
                                        <ArrowUpRight size={15} />
                                    </a>
                                </>
                            )}
                        </p>
                    </details>
                ))}
            </div>
        </section>
    );
}
