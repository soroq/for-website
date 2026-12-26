import PrivacyPage, { metadata } from "@/app/privacy/page";
import { GoogleSignInNotice } from "@/components/shared/entry/GoogleSignInNotice";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

describe("the public privacy policy", () => {
    it("uses the same URL for sign-in and the public page", () => {
        const url = metadata.alternates.canonical;
        expect(url).toBe("https://soroq.dev/privacy");
        expect(renderToStaticMarkup(<GoogleSignInNotice />)).toContain(`href="${url}"`);
    });

    it("renders Google data disclosures and account controls without JavaScript", () => {
        const html = renderToStaticMarkup(<PrivacyPage />);
        expect(html).toContain("What we collect from Google");
        expect(html).toContain("How we use Google account data");
        expect(html).toContain("Who can see or receive your data");
        expect(html).toContain("Storage, security and retention");
        expect(html).toContain("https://myaccount.google.com/connections");
        expect(html).toContain("delete your account");
        expect(html).toContain("mailto:support@soroq.dev");
    });
});
