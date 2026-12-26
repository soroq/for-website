import { Brand } from "@/components/shared/brand";
import { ThemeToggle } from "@/components/shared/theme";
import { privacySections } from "@/constants/privacy";
import { siteLinks } from "@/lib/config/links";

export default function PrivacyPage() {
    return (
        <div className="site">
            <header className="border-b border-border">
                <div className="frame flex h-19 items-center justify-between">
                    <Brand />
                    <ThemeToggle />
                </div>
            </header>
            <main className="frame py-12 md:py-20">
                <article className="mx-auto max-w-[70ch] space-y-10 leading-7 text-muted-foreground [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground">
                    <header className="space-y-5">
                        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                            Soroq Privacy Policy
                        </h1>
                        <p className="text-sm">
                            Last updated <time dateTime="2026-12-26">26 December 2026</time>
                        </p>
                        <p className="text-lg leading-8">
                            Soroq helps developers deliver updates to Flutter apps. This policy
                            covers our website, documentation, console, command-line tools and
                            hosted update service.
                        </p>
                        <a href="#your-choices">Manage your data or request deletion</a>
                    </header>
                    {privacySections.map(({ id, title, paragraphs }) => (
                        <section
                            key={id}
                            id={id}
                            className="space-y-4"
                        >
                            <h2>{title}</h2>
                            {paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </section>
                    ))}
                    <section
                        id="your-choices"
                        className="space-y-4 border-t border-border pt-10"
                    >
                        <h2>Your choices and how to delete your data</h2>
                        <p>
                            Sign out of the console to end your console session. Run{" "}
                            <code>soroq logout</code> to revoke the current CLI credential. You can
                            remove Soroq in your{" "}
                            <a href="https://myaccount.google.com/connections">
                                Google Account connections
                            </a>
                            . Disconnecting Google does not delete your Soroq records or revoke
                            existing CLI credentials.
                        </p>
                        <p>
                            To access, correct or delete your personal data, delete your account or
                            ask a privacy question, email{" "}
                            <a href="mailto:support@soroq.dev">support@soroq.dev</a> from the
                            address associated with your account. Tell us what you want us to do and
                            which workspace is involved. We may verify your identity before acting.
                            Never send passwords, tokens or signing keys.
                        </p>
                        <p>
                            If you use an app that receives Soroq updates, contact its developer
                            about the data the app collects. You can also contact us about the
                            update service.
                        </p>
                    </section>
                    <a
                        className="inline-block"
                        href={siteLinks.home}
                    >
                        Back to Soroq
                    </a>
                </article>
            </main>
        </div>
    );
}
