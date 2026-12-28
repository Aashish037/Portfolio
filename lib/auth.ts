import "server-only";
import { getServerSession, type NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import { redirect } from "next/navigation";

// The numeric ID of github.com/Aashish037. Unlike a username, it can never pass to someone else.
const ADMIN_GITHUB_ID = "114501353";

const required = ["GITHUB_ID", "GITHUB_SECRET", "NEXTAUTH_SECRET"];

/** Names of the sign-in settings that still have to be added. */
export const missingAuthSettings = () =>
  required.filter((name) => !process.env[name]);

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: "/admin/login", error: "/admin/login" },
  callbacks: {
    signIn: ({ account }) =>
      account?.provider === "github" &&
      account.providerAccountId === ADMIN_GITHUB_ID,
    session: ({ session, token }) => ({ ...session, userId: token.sub }),
  },
};

export async function isAdmin() {
  if (missingAuthSettings().length) return false;
  const session = await getServerSession(authOptions);
  return (session as { userId?: string } | null)?.userId === ADMIN_GITHUB_ID;
}

/** Call at the top of every admin page. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
