import Link from "next/link";
import { signOut } from "@/app/admin/login/actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <Link href="/admin" className="brand">
            Admin
          </Link>
          <div className="header-actions">
            <ThemeToggle />
            <a
              className="btn ghost btn-small"
              href="/"
              target="_blank"
              rel="noopener"
            >
              View site
            </a>
            <form action={signOut}>
              <button type="submit" className="btn ghost btn-small">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="wrap admin-main">{children}</main>
    </>
  );
}
