import { Notifications } from "@/components/shared/notifications";
import { themeScript } from "@/constants/theme";
import "./globals.css";

export const metadata = { icons: { icon: "/favicon.svg" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html
            lang="en"
            data-theme="dark"
            suppressHydrationWarning
        >
            <head>
                <meta
                    name="theme-color"
                    content="#101114"
                    suppressHydrationWarning
                />
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                {children}
                <Notifications />
            </body>
        </html>
    );
}
