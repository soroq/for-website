import { AndroidLogo } from "@/components/shared/platforms/AndroidLogo";
import { AppleLogo } from "@/components/shared/platforms/AppleLogo";
import { PatchStack } from "@/components/shared/stack";
import { siteLinks } from "@/lib/config/links";
import { PRODUCT } from "@/lib/config/product";
import { ArrowRight, CirclePlay } from "lucide-react";

export function Hero() {
    return (
        <section
            className="intro"
            aria-label="Flutter updates"
        >
            <div className="frame">
                <div className="pitch">
                    <h1>
                        Ship Flutter fixes
                        <br />
                        over the air.
                    </h1>
                    <p>
                        Soroq helps Flutter developers send signed bug fixes to their iOS and
                        Android apps, track each rollout and roll back a patch if it fails.
                    </p>
                    <div className="actions">
                        <a
                            className="action primary"
                            href="#start"
                        >
                            Get started <ArrowRight size={18} />
                        </a>
                        <a
                            className="action try"
                            href="#how"
                        >
                            <CirclePlay
                                size={19}
                                strokeWidth={1.65}
                            />{" "}
                            Try the demo
                        </a>
                    </div>
                    <div className="platforms">
                        <a href={siteLinks.guide("ios-quickstart")}>
                            <AppleLogo className="size-4" /> iOS
                        </a>
                        <a href={siteLinks.guide("android-quickstart")}>
                            <AndroidLogo className="size-5" /> Android
                        </a>
                        <a href={siteLinks.guide("product-status")}>
                            Flutter {PRODUCT.flutterVersion}
                        </a>
                    </div>
                </div>
                <PatchStack />
            </div>
        </section>
    );
}
