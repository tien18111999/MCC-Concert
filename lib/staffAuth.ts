import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

function staffStatus(request: Request) {
  const expected = process.env.STAFF_PASSWORD;
  if (!expected) return "unconfigured" as const;
  const given = request.headers.get("x-staff-key") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length === 0 || a.length !== b.length || !timingSafeEqual(a, b)) {
    return "denied" as const;
  }
  return "ok" as const;
}

export function staffDenied(request: Request) {
  const status = staffStatus(request);
  if (status === "ok") return null;
  if (status === "unconfigured") {
    return NextResponse.json({ error: "Staff access is not configured." }, { status: 503 });
  }
  return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
}
