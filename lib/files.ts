import "server-only";
import { del, put } from "@vercel/blob";
import { isFileUsed } from "./store";

export type UploadKind = "image" | "resume";

const MAX_BYTES = 4 * 1024 * 1024;

const startsWith = (bytes: Uint8Array, text: string, offset = 0) =>
  [...text].every((char, i) => bytes[offset + i] === char.charCodeAt(0));

/** Works out the type from the file itself, because names and browser types can be wrong. */
function detectType(bytes: Uint8Array) {
  if (startsWith(bytes, "RIFF") && startsWith(bytes, "WEBP", 8)) {
    return { type: "image/webp", extension: "webp" };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { type: "image/jpeg", extension: "jpg" };
  }
  if (bytes[0] === 0x89 && startsWith(bytes, "PNG", 1)) {
    return { type: "image/png", extension: "png" };
  }
  if (startsWith(bytes, "%PDF-")) {
    return { type: "application/pdf", extension: "pdf" };
  }
  return null;
}

/** Stores a file and returns its public address, or a message explaining why it can't be used. */
export async function storeFile(file: File, kind: UploadKind) {
  if (file.size > MAX_BYTES) return { error: "The file is larger than 4 MB." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const found = detectType(bytes);
  const wanted = kind === "resume" ? "application/pdf" : "image/";
  if (!found?.type.startsWith(wanted)) {
    return {
      error:
        kind === "resume"
          ? "The resume has to be a PDF."
          : "Use a JPG, PNG or WebP image.",
    };
  }
  const name = kind === "resume" ? "resume" : "thumbnails/project";
  const blob = await put(`${name}.${found.extension}`, Buffer.from(bytes), {
    access: "public",
    addRandomSuffix: true,
    contentType: found.type,
  });
  return { url: blob.url };
}

/** Deletes an uploaded file once nothing uses it. A failure here must never undo a save. */
export async function cleanUpFile(url: unknown) {
  if (typeof url !== "string") return;
  if (!/^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\//.test(url))
    return;
  try {
    if (!(await isFileUsed(url))) await del(url);
  } catch (error) {
    console.warn("Could not delete an unused file.", error);
  }
}
