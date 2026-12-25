import { siteLinks } from "@/shared/siteLinks";
import { useLayoutEffect } from "react";
import { ArrowRight, ArrowUpRight, Check, FileCode2, Package, Plus, Smartphone } from "lucide-react";
import { Wordmark } from "@/components/SoroqMark";
import { PRODUCT } from "@/lib/productConstants";
import { Header, Hero } from "./Hero";
import { HowItWorks } from "./how-it-works";
import { SafetyShelf } from "./safety-shelf";
import { DevSequence } from "./dev-sequence";
import "./landing.css";

const FAQ = [
  {
    q: "Can I patch an app that’s already in the store?",
    a: "Yes, once you ship a store release built with Soroq. Users need to install that version before they can receive Dart patches.",
  },
  {
    q: "When will users see a fix?",
    a: "The app downloads the patch in the background and verifies it. Your users see the change the next time they open the app.",
  },
  {
    q: "How does the app verify a patch?",
    a: "The device checks the signature and file digest, then confirms the patch matches its build and channel. If any check fails, the app keeps running the current code.",
    link: { label: "Read the security model", href: siteLinks.guide("security-model") },
  },
  {
    q: "How do I limit the first rollout?",
    a: "Add --rollout 10 to include 10% of devices. On Android, omitting this flag publishes to 100%. On iOS, omitting it builds the patch without publishing. Check the launch reports before increasing the percentage.",
  },
  {
    q: "What if a patch crashes on launch?",
    a: "The device returns to the last working version after the first crash of a new patch on Android or two consecutive failed launches on iOS. You can also roll back the rollout to the store build with the CLI.",
  },
  {
    q: "What should I know before shipping on iOS?",
    a: "Use a Mac with Xcode and your app’s signing credentials. Changed code runs through an interpreter, so keep intensive calculations in a store release. Review Apple’s App Review Guideline 2.5.2 for your app before shipping.",
  },
  {
    q: "Do I need an account to try Soroq?",
    a: "You can run the demo, install the CLI, initialize a project and run soroq doctor without signing in. Publishing patches and reading device reports require a Google account enabled for Soroq.",
  },
];

function Compatibility() {
  return (
    <section className="block-section frame" id="patches">
      <div className="section-heading">
        <div>
          <h2>What can you patch?</h2>
        </div>
        <a className="inline-link" href={siteLinks.guide("compatibility-limitations")}>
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
          <strong>Tested on Pixel 7 and iPhone 15 Pro.</strong> The device tests covered patching, relaunch,
          rollback and rejection of a modified patch.
        </p>
        <a className="inline-link" href={siteLinks.guide("product-status#tested-on-real-phones")}>
          View test details <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="block-section frame questions" id="faq">
      <div>
        <h2>Common questions</h2>
        <a className="inline-link" href={siteLinks.guide("before-you-begin")}>
          Check requirements <ArrowUpRight size={16} />
        </a>
      </div>
      <div>
        {FAQ.map(({ q, a, link }) => (
          <details key={q}>
            <summary>
              {q}
              <Plus aria-hidden size={20} />
            </summary>
            <p>
              {a}
              {link && (
                <>
                  <br />
                  <a href={link.href} className="inline-link">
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

function Footer() {
  return (
    <footer>
      <div className="frame">
        <a className="wordmark" href="/">
          <Wordmark />
        </a>
        <nav aria-label="Footer">
          <a href={siteLinks.docs}>Docs</a>
          <a href={siteLinks.guide("security-model")}>Security</a>
          <a href={siteLinks.guide("product-status")}>CLI {PRODUCT.cliVersion}</a>
          <a href={siteLinks.console}>Console</a>
          <a href="https://github.com/soroq">GitHub</a>
        </nav>
        <span>© {new Date().getFullYear()} Soroq</span>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  // On a cold link the browser can look for the fragment before this route loads.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && window.scrollY === 0) {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <div className="site">
      <Header />
      <main id="main">
        <Hero />
        <SafetyShelf />
        <section className="block-section frame" id="how">
          <div className="section-heading">
            <div>
              <h2>Try a Flutter patch</h2>
              <p className="explain">
                The checkout ignores a $20 discount. Choose a rollout, send the fix, and watch the total
                change on relaunch.
              </p>
            </div>
            <a className="inline-link" href={siteLinks.guide("what-is-soroq")}>
              How Soroq works <ArrowUpRight size={16} />
            </a>
          </div>
          <HowItWorks />
        </section>
        <Compatibility />
        <Questions />
        <section id="start" className="band">
          <div className="frame block-section setup" id="docs">
            <div>
              <h2>Get started</h2>
              <p className="explain">
                Install the CLI and check your project locally. Your existing Flutter SDK stays in place.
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
              <a href={siteLinks.guide("getting-started")} className="action primary">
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
