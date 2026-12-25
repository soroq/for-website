import Image from "next/image";

export function Wordmark() {
    return (
        <>
            <Image
                unoptimized
                loading="eager"
                className="show-on-light"
                src="/assets/brand/soroq-horizontal.svg"
                width="126"
                height="36"
                alt="Soroq"
            />
            <Image
                unoptimized
                loading="eager"
                className="show-on-dark"
                src="/assets/brand/soroq-horizontal-dark.svg"
                width="126"
                height="36"
                alt="Soroq"
            />
        </>
    );
}
