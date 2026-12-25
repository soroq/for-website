import toast from "react-hot-toast";

export async function copyText(text: string) {
    try {
        await navigator.clipboard.writeText(text);

        return "Copied";
    } catch {
        toast.error("Clipboard unavailable. Select the text to copy it.", { id: "clipboard" });

        return "Copy failed";
    }
}
