import { useLayoutEffect } from "react";
import { ArrowRight, ArrowUpRight, Check, FileCode2, Package, Plus, Smartphone } from "lucide-react";
import { Wordmark } from "@/components/SoroqMark";
import { PRODUCT } from "@/lib/productConstants";
import { Header, Hero } from "./Hero";
import { HowItWorks } from "./how-it-works";
import { SafetyShelf } from "./safety-shelf";
import { DevSequence } from "./dev-sequence";
import "./landing.css";

const docs = PRODUCT.docsUrl;
const FAQ = [
  {
    q: "Can I patch an app that’s already in the store?",
    a: "Only if you built that version with Soroq. For an existing Flutter app, build and ship one new store release with the Soroq CLI. Once users install that release, you can send it compatible Dart fixes.",
  },
  {
    q: "When will users see a fix?",
    a: "A device in your rollout downloads the patch while the app runs. The app starts the verified patch on its next launch. An active session keeps running the original code.",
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
          <p className="kicker">Compatibility</p>
          <h2>What can you patch?</h2>
        </div>
        <a className="inline-link" href={docs + "compatibility-limitations"}>
          Full compatibility guide <ArrowUpRight size={16} />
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
        <a className="inline-link" href={docs + "product-status#tested-on-real-phones"}>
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
        <p className="kicker">FAQ</p>
        <h2>Before you ship.</h2>
        <a className="inline-link" href={docs + "before-you-begin"}>
          Check requirements <ArrowUpRight size={16} />
        </a>
      </div>
      <div>
        {FAQ.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <Plus aria-hidden size={20} />
            </summary>
            <p>{a}</p>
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
          <a href={docs}>Docs</a>
          <a href={docs + "security-model"}>Security</a>
          <a href={docs + "product-status"}>Versions</a>
          <a href={PRODUCT.consoleUrl}>Console</a>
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
        <section className="block-section frame" id="how">
          <div className="section-heading">
            <div>
              <p className="kicker">Interactive demo</p>
              <h2>Patch a checkout bug.</h2>
              <p className="explain">This app misses a $20 discount. Fix it on the next launch.</p>
            </div>
            <a className="inline-link" href={docs + "what-is-soroq"}>
              How Soroq works <ArrowUpRight size={16} />
            </a>
          </div>
          <HowItWorks />
        </section>
        <section id="safety" className="band">
          <div className="frame block-section">
            <div className="section-heading">
              <div>
                <p className="kicker">Safety</p>
                <h2>What protects each release?</h2>
              </div>
              <a className="inline-link" href={docs + "security-model"}>
                Security model <ArrowUpRight size={16} />
              </a>
            </div>
            <SafetyShelf />
          </div>
        </section>
        <Compatibility />
        <Questions />
        <section id="start" className="band">
          <div className="frame block-section setup" id="docs">
            <div>
              <p className="kicker">Get started</p>
              <h2>Try Soroq in your app.</h2>
              <p className="explain">
                Check your project locally before you sign in. Soroq installs its own build tools and leaves
                your Flutter SDK in place.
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
              <a href={docs + "getting-started"} className="action primary">
                Open quickstart <ArrowRight size={17} />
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
