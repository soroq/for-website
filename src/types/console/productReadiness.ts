import { type ConsoleStat, type ConsoleValueRow, type JsonRecord } from "@/types/console";

export type ProductCommandRow = {
    label: string;
    command: string;
};

export type ProductReadinessView = {
    ownershipRows: ConsoleStat[];
    developerCommandRows: ProductCommandRow[];
    billingRows: ConsoleStat[];
    trustRows: ConsoleStat[];
    domainRows: ConsoleValueRow[];
    sampledOwnershipApps: JsonRecord[];
};
