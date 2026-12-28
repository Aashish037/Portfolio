"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import {
  copyItem,
  deleteItem,
  moveItem,
  setItemHidden,
  type ActionResult,
} from "@/app/admin/actions";
import type { Kind } from "@/lib/schema";

type Row = { id: string; hidden: boolean; title: string; image: string };

export function ItemList({ kind, items }: { kind: Kind; items: Row[] }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState("");

  const run = (action: () => Promise<ActionResult>) =>
    start(async () => {
      try {
        const result = await action();
        setMessage(result.ok ? "" : result.message);
      } catch {
        setMessage("That didn't work. Please try again.");
      }
    });

  const remove = (row: Row) => {
    if (
      confirm(
        `Delete "${row.title}"? This can't be undone. To keep it for later, use Hide instead.`,
      )
    ) {
      run(() => deleteItem(kind, row.id));
    }
  };

  return (
    <>
      <p className="admin-error" role="alert">
        {message}
      </p>
      <ol className="admin-list" aria-busy={pending}>
        {items.map((row, i) => (
          <li key={row.id}>
            {row.image && (
              <Image
                src={row.image}
                alt=""
                width={96}
                height={72}
                className="admin-thumb"
              />
            )}
            <Link href={`/admin/${kind}/${row.id}`} className="admin-item">
              <strong>{row.title}</strong>
              {row.hidden && <span className="note">Hidden</span>}
            </Link>
            <div className="admin-row-actions">
              <button
                type="button"
                className="btn ghost btn-icon"
                aria-label={`Move ${row.title} up`}
                disabled={pending || i === 0}
                onClick={() => run(() => moveItem(kind, row.id, "up"))}
              >
                ↑
              </button>
              <button
                type="button"
                className="btn ghost btn-icon"
                aria-label={`Move ${row.title} down`}
                disabled={pending || i === items.length - 1}
                onClick={() => run(() => moveItem(kind, row.id, "down"))}
              >
                ↓
              </button>
              <Link
                href={`/admin/${kind}/${row.id}`}
                className="btn solid btn-small"
                aria-label={`Edit ${row.title}`}
              >
                Edit
              </Link>
              <button
                type="button"
                className="btn ghost btn-small"
                aria-label={`Copy ${row.title}`}
                disabled={pending}
                onClick={() => run(() => copyItem(kind, row.id))}
              >
                Copy
              </button>
              <button
                type="button"
                className="btn ghost btn-small"
                aria-label={`${row.hidden ? "Show" : "Hide"} ${row.title}`}
                disabled={pending}
                onClick={() =>
                  run(() => setItemHidden(kind, row.id, !row.hidden))
                }
              >
                {row.hidden ? "Show" : "Hide"}
              </button>
              <button
                type="button"
                className="btn ghost btn-small"
                aria-label={`Delete ${row.title}`}
                disabled={pending}
                onClick={() => remove(row)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
