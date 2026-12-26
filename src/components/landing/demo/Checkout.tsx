import { STATES, TRANSITIONS } from "@/constants/landing/demo";
import type { CheckoutProps } from "@/types/landing/demo/Checkout";
import { BatteryFull, Check, CircleAlert, RotateCcw, Signal, Wifi } from "lucide-react";

export function Checkout({ phase, ios }: CheckoutProps) {
    const fixed = phase === "patched" || phase === "reverting";
    const pending = phase in TRANSITIONS;

    function renderMessage() {
        if (pending) return <span className="loader" />;
        if (fixed) return <Check size={15} />;
        if (phase === "restored") return <RotateCcw size={14} />;

        return <CircleAlert size={14} />;
    }

    return (
        <div
            className="sim-device"
            data-ios={ios}
            data-phase={phase}
        >
            <div className="handset">
                <div
                    className="phone-status"
                    aria-hidden="true"
                >
                    <span>9:41</span>
                    <span />
                    <Signal size={13} />
                    <Wifi size={13} />
                    <BatteryFull size={17} />
                </div>
                <div className="checkout">
                    <p>Checkout</p>
                    <div className="ticket">
                        <svg
                            viewBox="0 0 220 86"
                            preserveAspectRatio="xMidYMid slice"
                            aria-hidden="true"
                        >
                            <rect
                                width="220"
                                height="86"
                                fill="#d6e2ff"
                            />
                            <circle
                                cx="152"
                                cy="30"
                                r="20"
                                fill="#fffdf5"
                            />
                            <path
                                d="M0 35L35 17L86 48L117 30L174 54L198 22L220 38V86H0Z"
                                fill="#849ecd"
                            />
                            <path
                                d="M0 61L26 54L75 12L114 51L131 41L187 64L220 48V86H0Z"
                                fill="#3f63ac"
                            />
                            <path
                                d="M46 37L75 12L105 42L83 30L80 38L69 23L61 32L62 28Z"
                                fill="#edf4ff"
                            />
                            <path
                                d="M0 39L56 63L90 51L131 74L178 54L194 57L220 36V86H0Z"
                                fill="#1d3a74"
                            />
                            <path
                                d="M0 54L47 69L115 78L154 68L190 73L220 61V86H0Z"
                                fill="#102650"
                            />
                        </svg>
                        <b>Alpine day pass</b>
                    </div>
                    <dl>
                        <div>
                            <dt>2 × $60.00</dt>
                            <dd>$120.00</dd>
                        </div>
                        <div>
                            <dt>Discount</dt>
                            <dd>−$20.00</dd>
                        </div>
                        <div className="order-total">
                            <dt>Total</dt>
                            <dd key={String(fixed)}>{fixed ? "$100.00" : "$120.00"}</dd>
                        </div>
                    </dl>
                </div>
                <div
                    className="phone-message"
                    role="status"
                    aria-atomic="true"
                >
                    {renderMessage()}
                    {STATES[phase]}
                    <span className="sr-only">. Total {fixed ? "$100" : "$120"}.</span>
                </div>
            </div>
        </div>
    );
}
