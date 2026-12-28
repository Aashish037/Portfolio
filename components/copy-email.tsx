"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      className="btn ghost btn-copy"
      aria-live="polite"
      onClick={copy}
    >
      {copied ? "Email copied" : "Copy my email"}
    </button>
  );
}
