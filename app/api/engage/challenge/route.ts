import { json, newChallenge } from "@/lib/engage/http";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return guard(async () => json(await newChallenge()));
}
