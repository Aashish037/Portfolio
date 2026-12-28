import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ItemList } from "@/components/admin/item-list";
import { kindInfo } from "@/lib/admin-fields";
import { requireAdmin } from "@/lib/auth";
import { isKind } from "@/lib/schema";
import { hasDatabase, listItems, readSettings } from "@/lib/store";

export default async function KindPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  await requireAdmin();
  const { kind } = await params;
  if (!isKind(kind)) notFound();
  if (!hasDatabase() || !(await readSettings())) redirect("/admin");
  const items = await listItems(kind);
  const info = kindInfo[kind];

  return (
    <>
      <Link href="/admin" className="admin-back">
        <span className="ul">All content</span>
      </Link>
      <div className="admin-title">
        <h1>{info.title}</h1>
        <Link href={`/admin/${kind}/new`} className="btn solid">
          Add {info.one}
        </Link>
      </div>
      {items.length === 0 ? (
        <p>
          Nothing here yet. This section stays off the website until you add
          something.
        </p>
      ) : (
        <ItemList
          kind={kind}
          items={items.map(({ id, hidden, data }) => ({
            id,
            hidden,
            title: String(data.title ?? "Untitled"),
            image: typeof data.imageUrl === "string" ? data.imageUrl : "",
          }))}
        />
      )}
    </>
  );
}
