import "server-only";
import { createHash } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const PER_VISITOR = 5;
const IN_TOTAL = 100;

const db = () =>
  neon(process.env.DATABASE_URL!, { fetchOptions: { cache: "no-store" } });

const visitorKey = (address: string) =>
  createHash("sha256").update(address).digest("hex");

/**
 * Records an attempt and says whether it may go ahead: five per visitor every 15 minutes.
 * Kept in the database because the site can run on several servers at once.
 */
export async function allowAttempt(address: string) {
  const sql = db();
  const visitor = visitorKey(address);
  await sql.transaction([
    sql`create table if not exists login_attempts (
      visitor text not null,
      tried_at timestamptz not null default now())`,
    sql`delete from login_attempts where tried_at < now() - interval '15 minutes'`,
    sql`insert into login_attempts (visitor) values (${visitor})`,
  ]);
  const [{ mine, total }] = await sql`
    select (count(*) filter (where visitor = ${visitor}))::int as mine, count(*)::int as total
    from login_attempts`;
  return mine <= PER_VISITOR && total <= IN_TOTAL;
}

export async function clearAttempts(address: string) {
  await db()`delete from login_attempts where visitor = ${visitorKey(address)}`;
}
