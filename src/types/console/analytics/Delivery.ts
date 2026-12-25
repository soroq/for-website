import type { useDelivery } from "@/hooks/console/useDelivery";
import type { Props } from "@/types/console/analytics";

export type DeliveryProps = {
    delivery: ReturnType<typeof useDelivery>;
    onOpenRollback: Props["onOpenRollback"];
};
