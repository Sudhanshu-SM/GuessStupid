import { NextRequest, NextResponse } from "next/server";
import { LAUNCH_DATE_UTC } from "@/lib/config";
import { utcDateKey } from "@/lib/dates";
import { DAILY_SLOTS } from "@/lib/server/daily";
import { dailyAggregateDb } from "@/lib/server/db";

export const runtime = "nodejs";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(req: NextRequest) {
  const today = utcDateKey();
  const requested = req.nextUrl.searchParams.get("date") ?? today;
  if (!DATE_RE.test(requested) || requested < LAUNCH_DATE_UTC || requested > today) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }
  const slot = Number.parseInt(req.nextUrl.searchParams.get("slot") ?? "0", 10);
  if (!Number.isInteger(slot) || slot < 0 || slot >= DAILY_SLOTS) {
    return NextResponse.json({ error: "Invalid slot" }, { status: 400 });
  }
  const agg = await dailyAggregateDb(requested, slot);
  return NextResponse.json({ aggregate: agg });
}
