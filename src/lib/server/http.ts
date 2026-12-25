import { isAxiosError } from "axios";

export function json(data: unknown, status = 200) {
    return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export function failure(message: string, status: number) {
    return json({ error: message }, status);
}

export async function handle(run: () => Promise<Response> | Response) {
    try {
        return await run();
    } catch (error) {
        if (isAxiosError(error)) return failure("Control plane unavailable.", 502);

        return failure("Hosted operator surface is not configured yet.", 500);
    }
}
