import { firebaseConfig } from "@/lib/config/server";
import { handle, json } from "@/lib/server/http";

export const GET = () => handle(() => json({ firebase: firebaseConfig(), provider: "google" }));
