import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { isAdmin, missingAuthSettings } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const missing = missingAuthSettings();

  return (
    <main className="wrap admin-login">
      <h1>Portfolio admin</h1>
      {missing.length > 0 ? (
        <p>
          Sign-in isn&apos;t set up yet. Add these settings, then restart the
          site: {missing.join(", ")}.
        </p>
      ) : (
        <LoginForm />
      )}
      <Link href="/">
        <span className="ul">Back to the website</span>
      </Link>
    </main>
  );
}
