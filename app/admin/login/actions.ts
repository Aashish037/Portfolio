"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  endSession,
  isPasswordCorrect,
  missingAuthSettings,
  startSession,
} from "@/lib/auth";
import { allowAttempt, clearAttempts } from "@/lib/login-limit";

/** Returns a message when sign-in fails; otherwise opens the admin. */
export async function signIn(_previous: string, form: FormData) {
  if (missingAuthSettings().length) return "Sign-in isn't set up yet.";
  const address =
    (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  try {
    if (!(await allowAttempt(address))) {
      return "Too many tries. Wait 15 minutes, then try again.";
    }
    if (!isPasswordCorrect(String(form.get("password") ?? ""))) {
      return "That password isn't right.";
    }
    await clearAttempts(address);
  } catch (error) {
    console.error("Sign-in could not reach the database.", error);
    return "Can't reach the database. Check DATABASE_URL, then try again.";
  }
  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}
