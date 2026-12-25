import { searchIndex } from "@/components/docs/helpers/search";
import { expect, it } from "vitest";

it("returns each destination once, keeping its best match before applying the limit", () => {
    const guide = {
        slug: "installation",
        anchor: "install",
        title: "Installation",
        group: "Start",
        heading: "Getting started",
        text: "CLI",
    };

    const section = { ...guide, heading: "Install the CLI" };
    const next = { ...guide, anchor: "path", heading: "Set the command path" };
    expect(searchIndex([guide, section, next], "CLI", 2)).toEqual([
        expect.objectContaining(section),
        expect.objectContaining(next),
    ]);
});
