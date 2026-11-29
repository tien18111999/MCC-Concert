import { getContainer } from "@/lib/payments/container";
import { staffDenied } from "@/lib/staffAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function random(request: Request) {
  const denied = staffDenied(request);
  if (denied) return denied;
  return getContainer().forecastController.random();
}

export const GET = random;
export const POST = random;
