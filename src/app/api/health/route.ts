import { ok } from "@/server/http";
import { getHealth } from "@/server/services/health.service";

export function GET() {
  return ok(getHealth());
}