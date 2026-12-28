import "server-only";
import { unstable_cache } from "next/cache";
import { defaultContent } from "./default-content";
import type { Content } from "./schema";
import { hasDatabase, readContent } from "./store";

export const CONTENT_TAG = "content";

// Saving in the admin clears this straight away. The hourly refresh is only a safety net.
const cachedContent = unstable_cache(readContent, ["content"], {
  tags: [CONTENT_TAG],
  revalidate: 3600,
});

/**
 * The content of the public page.
 * If the database fails, this throws on purpose: Next.js then keeps serving the last good page.
 */
export async function getContent(): Promise<Content> {
  if (!hasDatabase()) return defaultContent;
  return (await cachedContent()) ?? defaultContent;
}
