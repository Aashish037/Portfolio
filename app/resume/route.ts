import { NextResponse, type NextRequest } from "next/server";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

/** A lasting address that always leads to the current resume, wherever it is stored. */
export async function GET(request: NextRequest) {
  const { settings } = await getContent();
  return NextResponse.redirect(new URL(settings.site.resume, request.url), 307);
}
