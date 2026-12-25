import { CliLogin } from "@/components/cli-login";
import { Suspense } from "react";

export const metadata = { title: "Soroq CLI Login", robots: { index: false } };

export default function Login() {
    return (
        <Suspense>
            <CliLogin />
        </Suspense>
    );
}
