import { type createOperatorApi } from "@/network-calls/console";

export type TokenSource = () => Promise<string | null>;

export type OperatorApi = ReturnType<typeof createOperatorApi>;
