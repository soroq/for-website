import { features } from "@/constants/landing/safety";

export function SafetyShelf() {
    return (
        <section
            className="safeguards"
            id="safety"
            aria-label="Release safeguards"
        >
            <div className="frame">
                {features.map(({ Icon, title, body }) => (
                    <article key={title}>
                        <Icon
                            size={22}
                            aria-hidden="true"
                        />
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
