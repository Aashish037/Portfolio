"use server";

// Every action checks the sign-in itself, because actions can be called without opening an admin page.
import { revalidatePath, revalidateTag } from "next/cache";
import type { ZodError } from "zod";
import { isAdmin } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";
import { cleanUpFile, storeFile, type UploadKind } from "@/lib/files";
import {
  isKind,
  isSettingsSection,
  itemSchemas,
  settingsSchemas,
} from "@/lib/schema";
import * as store from "@/lib/store";

export type ActionResult =
  | { ok: true; id?: string; url?: string }
  | { ok: false; message: string; errors?: Record<string, string> };

const signedOut: ActionResult = {
  ok: false,
  message:
    "Your sign-in has ended. Open the admin in a new tab, sign in, then try again.",
};
const unknown: ActionResult = {
  ok: false,
  message: "This no longer exists. Go back and try again.",
};

function invalid(error: ZodError): ActionResult {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    errors[String(issue.path[0])] ??= issue.message;
  }
  return { ok: false, message: "Please fix the marked fields.", errors };
}

function publish() {
  revalidateTag(CONTENT_TAG);
  revalidatePath("/admin", "layout");
}

export async function setUp(): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  await store.setUpDatabase();
  publish();
  return { ok: true };
}

export async function saveSettings(
  section: string,
  values: unknown,
): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!isSettingsSection(section)) return unknown;
  const parsed = settingsSchemas[section].safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  const before = await store.readSettings();
  if (!before) return unknown;
  await store.writeSettings(section, parsed.data);
  publish();
  if (section === "site") await cleanUpFile(before.site.resume);
  return { ok: true };
}

export async function saveItem(
  kind: string,
  id: string | null,
  values: unknown,
  hidden: boolean,
): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!isKind(kind)) return unknown;
  const parsed = itemSchemas[kind].safeParse(values);
  if (!parsed.success) return invalid(parsed.error);
  if (!id) {
    const created = await store.insertItem(kind, parsed.data, hidden === true);
    publish();
    return { ok: true, id: created };
  }
  const before = await store.readItem(kind, id);
  if (!before) return unknown;
  await store.updateItem(kind, id, parsed.data, hidden === true);
  publish();
  await cleanUpFile(before.data.imageUrl);
  return { ok: true, id };
}

/** Copies an item to the end of its list. The copy starts hidden, so it can be edited first. */
export async function copyItem(
  kind: string,
  id: string,
): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!isKind(kind)) return unknown;
  const original = await store.readItem(kind, id);
  if (!original) return unknown;
  const title = `${original.data.title} (copy)`;
  const created = await store.insertItem(
    kind,
    { ...original.data, title },
    true,
  );
  publish();
  return { ok: true, id: created };
}

export async function deleteItem(
  kind: string,
  id: string,
): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!isKind(kind)) return unknown;
  const before = await store.readItem(kind, id);
  if (!before) return unknown;
  await store.removeItem(kind, id);
  publish();
  await cleanUpFile(before.data.imageUrl);
  return { ok: true };
}

export async function moveItem(
  kind: string,
  id: string,
  direction: "up" | "down",
): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!isKind(kind)) return unknown;
  await store.moveItem(kind, id, direction === "up" ? -1 : 1);
  publish();
  return { ok: true };
}

export async function setItemHidden(
  kind: string,
  id: string,
  hidden: boolean,
): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!isKind(kind)) return unknown;
  await store.setHidden(kind, id, hidden === true);
  publish();
  return { ok: true };
}

export async function uploadFile(form: FormData): Promise<ActionResult> {
  if (!(await isAdmin())) return signedOut;
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return {
      ok: false,
      message:
        "File storage isn't connected yet: BLOB_READ_WRITE_TOKEN is missing.",
    };
  }
  const file = form.get("file");
  const kind: UploadKind = form.get("kind") === "resume" ? "resume" : "image";
  if (!(file instanceof File)) {
    return { ok: false, message: "Choose a file first." };
  }
  const stored = await storeFile(file, kind);
  if ("error" in stored) return { ok: false, message: stored.error! };
  return { ok: true, url: stored.url };
}
