// All database reads and writes for the CMS.
import "server-only";
import { neon } from "@neondatabase/serverless";
import { defaultContent } from "./default-content";
import {
  itemSchemas,
  kinds,
  settingsSchemas,
  settingsSections,
  type Content,
  type Items,
  type Kind,
  type Settings,
  type SettingsSection,
} from "./schema";

export type StoredItem = {
  id: string;
  hidden: boolean;
  data: Record<string, unknown>;
};

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

const db = () =>
  neon(process.env.DATABASE_URL!, { fetchOptions: { cache: "no-store" } });

const UNDEFINED_TABLE = "42P01";

/** The saved settings, or null when the database has not been set up yet. */
export async function readSettings(): Promise<Settings | null> {
  let rows;
  try {
    rows = await db()`select data from site_settings where id = 1`;
  } catch (error) {
    if ((error as { code?: string }).code === UNDEFINED_TABLE) return null;
    throw error;
  }
  if (!rows.length) return null;
  const entries = settingsSections.map((section) => {
    const parsed = settingsSchemas[section].safeParse(rows[0].data[section]);
    if (!parsed.success) console.warn(`Saved "${section}" is not valid.`);
    return [
      section,
      parsed.success ? parsed.data : defaultContent.settings[section],
    ];
  });
  return Object.fromEntries(entries) as Settings;
}

/** Everything visitors should see: hidden and invalid items are left out. */
export async function readContent(): Promise<Content | null> {
  const settings = await readSettings();
  if (!settings) return null;
  const rows = await db()`
    select kind, data from content_items where not hidden order by position, id`;
  const items = Object.fromEntries(
    kinds.map((kind) => [
      kind,
      rows
        .filter((row) => row.kind === kind)
        .map((row) => itemSchemas[kind].safeParse(row.data))
        .flatMap((result) => (result.success ? [result.data] : [])),
    ]),
  ) as Items;
  return { settings, items };
}

export async function listItems(kind: Kind) {
  return (await db()`
    select id, hidden, data from content_items
    where kind = ${kind} order by position, id`) as StoredItem[];
}

export async function readItem(kind: Kind, id: string) {
  const rows = await db()`
    select id, hidden, data from content_items
    where kind = ${kind} and id::text = ${id}`;
  return (rows[0] as StoredItem | undefined) ?? null;
}

export async function countItems() {
  const rows = await db()`
    select kind, count(*)::int as total, (count(*) filter (where hidden))::int as hidden
    from content_items group by kind`;
  return new Map(
    rows.map((r) => [
      r.kind as Kind,
      { total: r.total as number, hidden: r.hidden as number },
    ]),
  );
}

export async function writeSettings(section: SettingsSection, data: unknown) {
  await db()`
    update site_settings
    set data = jsonb_set(data, array[${section}::text], ${JSON.stringify(data)}::jsonb), updated_at = now()
    where id = 1`;
}

export async function insertItem(kind: Kind, data: unknown, hidden: boolean) {
  const rows = await db()`
    insert into content_items (kind, position, hidden, data)
    select ${kind}::text, coalesce(max(position), 0) + 1, ${hidden}::boolean, ${JSON.stringify(data)}::jsonb
    from content_items where kind = ${kind}
    returning id`;
  return rows[0].id as string;
}

export async function updateItem(
  kind: Kind,
  id: string,
  data: unknown,
  hidden: boolean,
) {
  const rows = await db()`
    update content_items
    set data = ${JSON.stringify(data)}::jsonb, hidden = ${hidden}, updated_at = now()
    where kind = ${kind} and id::text = ${id} returning id`;
  return rows.length > 0;
}

export async function setHidden(kind: Kind, id: string, hidden: boolean) {
  await db()`
    update content_items set hidden = ${hidden}, updated_at = now()
    where kind = ${kind} and id::text = ${id}`;
}

export async function removeItem(kind: Kind, id: string) {
  await db()`
    delete from content_items where kind = ${kind} and id::text = ${id}`;
}

export async function moveItem(kind: Kind, id: string, step: 1 | -1) {
  const ids = (await listItems(kind)).map((item) => item.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  await db()`
    update content_items as item set position = o.position
    from jsonb_array_elements_text(${JSON.stringify(ids)}::jsonb) with ordinality as o(id, position)
    where item.id::text = o.id`;
}

/** Everything that is saved, exactly as stored. */
export async function readBackup() {
  const sql = db();
  const [settings, items] = await sql.transaction([
    sql`select data from site_settings where id = 1`,
    sql`select kind, position, hidden, data from content_items order by kind, position, id`,
  ]);
  return { settings: settings[0]?.data ?? null, items };
}

/** Whether any saved content still points at an uploaded file. */
export async function isFileUsed(url: string) {
  const rows = await db()`
    select exists (select 1 from content_items where position(${url} in data::text) > 0)
        or exists (select 1 from site_settings where position(${url} in data::text) > 0) as used`;
  return rows[0].used as boolean;
}

/** Creates the tables and copies the starting content in. Does nothing if that was already done. */
export async function setUpDatabase() {
  const sql = db();
  const { settings, items } = defaultContent;
  const seed = kinds.flatMap((kind) =>
    items[kind].map((data, i) => ({ kind, position: i + 1, data })),
  );
  await sql.transaction([
    sql`create table if not exists site_settings (
      id integer primary key check (id = 1),
      data jsonb not null,
      updated_at timestamptz not null default now())`,
    sql`create table if not exists content_items (
      id uuid primary key default gen_random_uuid(),
      kind text not null,
      position integer not null,
      hidden boolean not null default false,
      data jsonb not null,
      updated_at timestamptz not null default now())`,
    sql`create index if not exists content_items_order on content_items (kind, position)`,
    // The items are only copied when the settings row does not exist yet, so running this twice is safe.
    sql`insert into content_items (kind, position, data)
      select s.kind, s.position, s.data
      from jsonb_to_recordset(${JSON.stringify(seed)}::jsonb) as s(kind text, position integer, data jsonb)
      where not exists (select 1 from site_settings)`,
    sql`insert into site_settings (id, data) values (1, ${JSON.stringify(settings)}::jsonb)
      on conflict (id) do nothing`,
  ]);
}
