import { type ApiState, type JsonRecord, type OperatorTab } from "@/types/console";

export type ProductLayerTabPanelProps = {
    activeTab: OperatorTab;
    productState: ApiState<JsonRecord>;
    operatorEmail: string;
};
