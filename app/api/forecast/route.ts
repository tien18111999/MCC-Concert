import { getContainer } from "@/lib/payments/container";
import { staffDenied } from "@/lib/staffAuth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = (request: Request) => {
  const denied = staffDenied(request);
  if (denied) return denied;
  return getContainer().forecastController.assumptions();
};

export const POST = (request: Request) => {
  const denied = staffDenied(request);
  if (denied) return denied;
  return getContainer().forecastController.calculate(request);
};
