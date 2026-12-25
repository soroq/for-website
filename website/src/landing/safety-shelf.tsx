import { Package, RotateCcw, ShieldCheck } from "lucide-react";

const features = [
  {
    Icon: Package,
    title: "Start with a store build",
    body: "Publish a release built with Soroq to enable Dart patches.",
  },
  {
    Icon: ShieldCheck,
    title: "Signed patches",
    body: "Each device checks that the patch is signed and matches its build.",
  },
  {
    Icon: RotateCcw,
    title: "Automatic rollback",
    body: "If a patch fails to launch, the app restores the last working version.",
  },
];

export function SafetyShelf() {
  return (
    <section className="safeguards" id="safety" aria-label="Release safeguards">
      <div className="frame">
        {features.map(({ Icon, title, body }) => (
          <article key={title}>
            <Icon size={22} aria-hidden="true" />
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
