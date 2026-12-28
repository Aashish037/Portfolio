import { isAdmin } from "@/lib/auth";
import { readBackup } from "@/lib/store";

/** Downloads all saved content, including hidden items, as one file. */
export async function GET(request: Request) {
  if (!(await isAdmin())) {
    return Response.redirect(new URL("/admin/login", request.url), 303);
  }
  const day = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify(await readBackup(), null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="portfolio-backup-${day}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
