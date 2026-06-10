import { NextRequest, NextResponse } from "next/server";
import { utcDateKey } from "@/lib/dates";
import { getDailySetPublic } from "@/lib/server/daily";
import { parseLocale } from "@/types/i18n";

export const runtime = "nodejs";

/**
 * Today's daily set with first hints in the requested locale.
 * The home page server-renders the English set; clients with a non-English
 * locale swap it for this localized one after hydration.
 */
export async function GET(req: NextRequest) {
  const locale = parseLocale(req.nextUrl.searchParams.get("locale"));
  return NextResponse.json({ set: getDailySetPublic(utcDateKey(), locale) });
}
