import { type PatchDeliveryRow } from "@/types/console/analytics";
import type { Health } from "@/types/console/health";

export type PatchHeadingProps = { row: PatchDeliveryRow; h: Health; onClose: () => void };
