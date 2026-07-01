import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  // No database configured (e.g. a fresh deploy) — still report healthy so the
  // landing page is fully functional without any external dependencies.
  if (!db) {
    return Response.json({ ok: true, db: "not_configured" });
  }

  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, db: "connected" });
  } catch {
    return Response.json({ ok: false, db: "error" }, { status: 500 });
  }
}
