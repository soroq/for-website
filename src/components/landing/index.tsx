import { Compatibility } from "@/components/landing/Compatibility";
import { HowItWorks } from "@/components/landing/demo";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/hero/Header";
import { Hero } from "@/components/landing/hero/Hero";
import { Questions } from "@/components/landing/Questions";
import { SafetyShelf } from "@/components/landing/safety";
import { DevSequence } from "@/components/landing/setup";
import { siteLinks } from "@/lib/config/links";
import { PRODUCT } from "@/lib/config/product";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="site">
            <Header />
            <main id="main">
                <Hero />
                <SafetyShelf />
                <section
                    className="block-section frame"
                    id="how"
                >
                    <div className="section-heading">
                        <div>
                            <h2>Try a Flutter patch</h2>
                            <p className="explain">
                                The checkout ignores a $20 discount. Choose a rollout, send the fix,
                                and watch the total change on relaunch.
                            </p>
                        </div>
                        <a
                            className="inline-link"
                            href={siteLinks.guide("what-is-soroq")}
                        >
                            How Soroq works <ArrowUpRight size={16} />
                        </a>
                    </div>
                    <HowItWorks />
                </section>
                <Compatibility />
                <Questions />
                <section
                    id="start"
                    className="band"
                >
                    <div
                        className="frame block-section setup"
                        id="docs"
                    >
                        <div>
                            <h2>Get started</h2>
                            <p className="explain">
                                Install the Soroq CLI to build and sign a patch locally. Use the
                                console to see which devices installed it and how the app launched.
                            </p>
                            <p className="explain">
                                Sign in with Google to manage your releases. Soroq uses Firebase
                                Authentication to verify your email and check which projects you can
                                access in the console and CLI.
                            </p>
                            <ul className="requirements">
                                <li>
                                    <Check /> Flutter {PRODUCT.flutterVersion} on macOS or Linux
                                </li>
                                <li>
                                    <Check /> About 4 GB of free disk space
                                </li>
                                <li>
                                    <Check /> A Mac with Xcode for iOS builds
                                </li>
                            </ul>
                            <a
                                href={siteLinks.guide("getting-started")}
                                className="action primary"
                            >
                                Read the quickstart <ArrowRight size={17} />
                            </a>
                        </div>
                        <DevSequence />
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
