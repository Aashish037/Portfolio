"use client";

import { useState, useTransition } from "react";
import { setUp } from "@/app/admin/actions";

export function SetUpButton() {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState("");

  const run = () =>
    start(async () => {
      try {
        const result = await setUp();
        setMessage(result.ok ? "" : result.message);
      } catch {
        setMessage("That didn't work. Check the database, then try again.");
      }
    });

  return (
    <>
      <button
        type="button"
        className="btn solid"
        disabled={pending}
        onClick={run}
      >
        {pending ? "Copying…" : "Copy my content"}
      </button>
      <p className="admin-error" role="alert">
        {message}
      </p>
    </>
  );
}
