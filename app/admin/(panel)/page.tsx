import Link from "next/link";
import { SetUpButton } from "@/components/admin/set-up-button";
import { kindInfo, settingsInfo } from "@/lib/admin-fields";
import { requireAdmin } from "@/lib/auth";
import { kinds, type SettingsSection } from "@/lib/schema";
import { countItems, hasDatabase, readSettings } from "@/lib/store";

export default async function AdminHome() {
  await requireAdmin();

  if (!hasDatabase()) {
    return (
      <>
        <h1>Connect the database</h1>
        <p>
          DATABASE_URL is missing. Add it, then restart the site. Until then the
          website shows its built-in content.
        </p>
      </>
    );
  }

  if (!(await readSettings())) {
    return (
      <>
        <h1>One last step</h1>
        <p>
          The database is connected but empty. This copies the current website
          content into it, so you can edit it here.
        </p>
        <SetUpButton />
      </>
    );
  }

  const counts = await countItems();

  return (
    <>
      <div className="admin-title">
        <h1>Your portfolio</h1>
        <a href="/admin/backup" className="btn ghost" download>
          Download a backup
        </a>
      </div>
      <p className="muted">Changes appear on the website when you save.</p>
      <ul className="admin-cards">
        {(Object.keys(settingsInfo) as SettingsSection[]).map((section) => (
          <li key={section}>
            <Link href={`/admin/settings/${section}`} className="admin-card">
              <strong>{settingsInfo[section].title}</strong>
              <span className="note">{settingsInfo[section].about}</span>
            </Link>
          </li>
        ))}
        {kinds.map((kind) => {
          const { total, hidden } = counts.get(kind) ?? { total: 0, hidden: 0 };
          return (
            <li key={kind}>
              <Link href={`/admin/${kind}`} className="admin-card">
                <strong>{kindInfo[kind].title}</strong>
                <span className="note">
                  {total} saved{hidden > 0 && `, ${hidden} hidden`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
