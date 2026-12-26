import { siteLinks } from "@/lib/config/links";
import { ArrowUpRight, FileCode2, Package, Smartphone } from "lucide-react";

export function Compatibility() {
    return (
        <section
            className="block-section frame"
            id="patches"
        >
            <div className="section-heading">
                <div>
                    <h2>What can you patch?</h2>
                </div>
                <a
                    className="inline-link"
                    href={siteLinks.guide("compatibility-limitations")}
                >
                    Compatibility guide <ArrowUpRight size={16} />
                </a>
            </div>
            <div className="compare">
                <div>
                    <h3>
                        <FileCode2 size={22} /> Send a Dart patch
                    </h3>
                    <ul>
                        <li>Screens, styles and text written in Dart</li>
                        <li>Business logic, calculations and state changes</li>
                        <li>Many pure Dart package updates</li>
                    </ul>
                </div>
                <div>
                    <h3>
                        <Package size={22} /> Ship a store release
                    </h3>
                    <ul>
                        <li>Native code and plugins with native components</li>
                        <li>Images, fonts, new icons and other assets</li>
                        <li>Flutter upgrades or a new app version</li>
                    </ul>
                </div>
            </div>
            <div className="evidence">
                <Smartphone size={22} />
                <p>
                    <strong>Tested on Pixel 7 and iPhone 15 Pro.</strong> The device tests covered
                    patching, relaunch, rollback and rejection of a modified patch.
                </p>
                <a
                    className="inline-link"
                    href={siteLinks.guide("product-status#tested-on-real-phones")}
                >
                    View test details <ArrowUpRight size={16} />
                </a>
            </div>
        </section>
    );
}
