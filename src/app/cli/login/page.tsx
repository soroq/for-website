import { CliLogin } from "@/components/cli-login";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Soroq CLI Login", robots: { index: false } };

export default function Login() {
    return (
        <Suspense>
            <CliLogin />
        </Suspense>
    );
}
