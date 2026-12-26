import type { ComponentProps } from "react";
import { DocsReader } from "./DocsReader";
import { LeftNav } from "./LeftNav";

export function DocsShell({
    activeSlug,
    ...props
}: Omit<ComponentProps<typeof DocsReader>, "navigation"> & { activeSlug: string }) {
    return (
        <DocsReader
            {...props}
            navigation={<LeftNav activeSlug={activeSlug} />}
        />
    );
}
