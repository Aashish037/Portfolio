"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/login/actions";

export function LoginForm() {
  const [message, action, pending] = useActionState(signIn, "");

  return (
    <form action={action} className="admin-form admin-login-form">
      <div className="admin-field">
        <label htmlFor="password" className="strong">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby="password-message"
        />
      </div>
      <p id="password-message" className="admin-error" role="alert">
        {message}
      </p>
      <button type="submit" className="btn solid" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
