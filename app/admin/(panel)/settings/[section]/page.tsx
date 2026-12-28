import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { EditForm } from "@/components/admin/edit-form";
import { settingsInfo } from "@/lib/admin-fields";
import { requireAdmin } from "@/lib/auth";
import { isSettingsSection } from "@/lib/schema";
import { hasDatabase, readSettings } from "@/lib/store";

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  await requireAdmin();
  const { section } = await params;
  if (!isSettingsSection(section)) notFound();
  const settings = hasDatabase() ? await readSettings() : null;
  if (!settings) redirect("/admin");
  const info = settingsInfo[section];

  return (
    <>
      <Link href="/admin" className="admin-back">
        <span className="ul">All content</span>
      </Link>
      <h1>{info.title}</h1>
      <EditForm
        target={{ type: "settings", section }}
        fields={info.fields}
        initial={settings[section]}
      />
    </>
  );
}
