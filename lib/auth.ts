import "server-only";
import {
  createHash,
  createHmac,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "portfolio-admin";
const SESSION_SECONDS = 7 * 24 * 60 * 60;
const MIN_PASSWORD_LENGTH = 12;

const password = () => process.env.ADMIN_PASSWORD ?? "";

/** What still has to be added before anyone can sign in. */
export function missingAuthSettings() {
  const missing: string[] = [];
  if (!process.env.DATABASE_URL) missing.push("DATABASE_URL");
  if (password().length < MIN_PASSWORD_LENGTH) {
    missing.push(`ADMIN_PASSWORD (at least ${MIN_PASSWORD_LENGTH} characters)`);
  }
  return missing;
}

const sameText = (a: string, b: string) => {
  const digest = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(digest(a), digest(b));
};

export const isPasswordCorrect = (attempt: string) =>
  sameText(attempt, password());

// The signing key comes from the password, so changing the password signs everyone out.
let signingKey: Buffer | undefined;
function sign(text: string) {
  signingKey ??= scryptSync(password(), "portfolio-admin-session", 32);
  return createHmac("sha256", signingKey).update(text).digest("hex");
}

export async function startSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  if (missingAuthSettings().length) return false;
  const [expires, signature] =
    (await cookies()).get(COOKIE)?.value.split(".") ?? [];
  if (!expires || !signature || !sameText(signature, sign(expires))) {
    return false;
  }
  return Number(expires) > Date.now();
}

/** Call at the top of every admin page. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
