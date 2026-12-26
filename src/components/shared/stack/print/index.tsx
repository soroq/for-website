import { description, source } from "@/constants/shared/stack/print";
import Image from "next/image";
import { useId } from "react";

export function StackPrint({ decorative = false }: { decorative?: boolean }) {
    const id = useId();

    return (
        <span
            className="stack-print"
            aria-hidden={decorative || undefined}
        >
            <Image
                unoptimized
                loading="eager"
                className="show-on-light"
                src={source}
                width="1254"
                height="1254"
                fetchPriority={decorative ? "auto" : "high"}
                alt={decorative ? "" : description}
            />
            <svg
                className="show-on-dark"
                role="img"
                aria-label={description}
                viewBox="0 0 1254 1254"
            >
                <defs>
                    <filter
                        id={id + "-ink"}
                        colorInterpolationFilters="sRGB"
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                    >
                        <feColorMatrix
                            values="-.24 0 0 0 .56
                                  -.22 0 0 0 .69
                                  -.05 0 0 0 1
                                  -1.18 0 0 0 1.16"
                        />
                    </filter>
                    <clipPath id={id + "-tile"}>
                        <path d="M585 106 Q626 87 666 106 L926 250 Q950 262 950 285 V339 Q950 359 929 370 L667 515 Q626 535 584 515 L321 369 Q301 358 301 340 V284 Q301 263 325 250 Z" />
                    </clipPath>
                    <linearGradient
                        id={id + "-glass"}
                        x2="0"
                        y2="1"
                    >
                        <stop
                            stopColor="#244584"
                            stopOpacity=".46"
                        />
                        <stop
                            offset="1"
                            stopColor="#253662"
                            stopOpacity=".22"
                        />
                    </linearGradient>
                </defs>
                <g fill={`url(#${id}-glass)`}>
                    <path d="M301 793 Q301 777 321 768 L622 602 925 768 Q945 779 945 793 V854 Q945 869 927 879 L663 1016 Q624 1032 584 1014 L321 879 Q301 869 301 854Z" />
                    <path d="M301 552 Q301 532 322 521 L623 354 927 520 Q945 532 945 550 V610 Q945 623 926 635 L663 775 Q624 794 584 775 L321 635 Q301 625 301 611Z" />
                </g>
                <image
                    width="1254"
                    height="1254"
                    href={source}
                    filter={`url(#${id}-ink)`}
                />
                <image
                    width="1254"
                    height="1254"
                    href={source}
                    clipPath={`url(#${id}-tile)`}
                    className="stack-tile"
                />
            </svg>
        </span>
    );
}
