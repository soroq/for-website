import { type PlatformState } from "@/types/docs/guide";
import { createContext } from "react";

export const PlatformContext = createContext<PlatformState | null>(null);
