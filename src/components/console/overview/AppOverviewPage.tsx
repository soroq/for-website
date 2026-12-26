import { Adoption } from "@/components/console/overview/Adoption";
import { NeedsAttention } from "@/components/console/overview/NeedsAttention";
import { StatusBanner } from "@/components/console/overview/StatusBanner";
import { VersionsTable } from "@/components/console/overview/VersionsTable";
import { type Props } from "@/types/console/overview";

export function AppOverviewPage(props: Props) {
    const { digest, versions } = props;

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-7">
            <StatusBanner
                digest={digest}
                onOpenDeviceHealth={props.onOpenDeviceHealth}
            />
            {digest.failing.length ? (
                <NeedsAttention
                    digest={digest}
                    versions={versions}
                    onOpenRollback={props.onOpenRollback}
                />
            ) : null}
            <Adoption versions={versions} />
            <VersionsTable {...props} />
        </div>
    );
}
