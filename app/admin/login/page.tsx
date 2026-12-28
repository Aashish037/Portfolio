import Link from "next/link";
import { redirect } from "next/navigation";
import { SignInButton } from "@/components/admin/session-buttons";
import { isAdmin, missingAuthSettings } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) redirect("/admin");
  const missing = missingAuthSettings();
  const { error } = await searchParams;

  return (
    <main className="wrap admin-login">
      <h1>Portfolio admin</h1>
      {missing.length > 0 ? (
        <p>
          Sign-in isn&apos;t set up yet. Add these settings, then restart the
          site: {missing.join(", ")}.
        </p>
      ) : (
        <>
          <p>Only the owner of this portfolio can sign in.</p>
          {error && (
            <p className="admin-error" role="alert">
              {error === "AccessDenied"
                ? "That GitHub account can't open this admin."
                : "Sign-in didn't work. Please try again."}
            </p>
          )}
          <SignInButton />
        </>
      )}
      <Link href="/">
        <span className="ul">Back to the website</span>
      </Link>
    </main>
  );
}
