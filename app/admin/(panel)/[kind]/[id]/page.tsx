import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { EditForm } from "@/components/admin/edit-form";
import { kindInfo } from "@/lib/admin-fields";
import { requireAdmin } from "@/lib/auth";
import { isKind } from "@/lib/schema";
import { hasDatabase, readItem, readSettings } from "@/lib/store";

export default async function ItemPage({
  params,
}: {
  params: Promise<{ kind: string; id: string }>;
}) {
  await requireAdmin();
  const { kind, id } = await params;
  if (!isKind(kind)) notFound();
  if (!hasDatabase() || !(await readSettings())) redirect("/admin");
  const item = id === "new" ? null : await readItem(kind, id);
  if (id !== "new" && !item) notFound();
  const info = kindInfo[kind];

  return (
    <>
      <Link href={`/admin/${kind}`} className="admin-back">
        <span className="ul">{info.title}</span>
      </Link>
      <h1>{item ? String(item.data.title) : `Add ${info.one}`}</h1>
      <EditForm
        target={{ type: "item", kind, id: item?.id ?? null }}
        fields={info.fields}
        initial={item?.data ?? {}}
        initialHidden={item?.hidden ?? false}
      />
    </>
  );
}
