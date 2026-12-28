"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { saveItem, saveSettings } from "@/app/admin/actions";
import { FieldInput } from "@/components/admin/field-input";
import type { Field } from "@/lib/admin-fields";
import type { Kind, SettingsSection } from "@/lib/schema";

type Target =
  | { type: "settings"; section: SettingsSection }
  | { type: "item"; kind: Kind; id: string | null };

type EditFormProps = {
  target: Target;
  fields: Field[];
  initial: Record<string, unknown>;
  initialHidden?: boolean;
};

/** Lists are edited as comma-separated text; everything else keeps its own type. */
function toForm(
  fields: Field[],
  data: Record<string, unknown>,
): Record<string, unknown> {
  return Object.fromEntries(
    fields.map((field) => {
      const value = data[field.name];
      if (field.type === "tags") {
        return [field.name, ((value as string[]) ?? []).join(", ")];
      }
      if (field.type === "rows") return [field.name, value ?? []];
      return [field.name, value ?? field.options?.[0].value ?? ""];
    }),
  );
}

function fromForm(fields: Field[], values: Record<string, unknown>) {
  return Object.fromEntries(
    fields.map(({ name, type }) => [
      name,
      type === "tags"
        ? String(values[name])
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : values[name],
    ]),
  );
}

export function EditForm({
  target,
  fields,
  initial,
  initialHidden = false,
}: EditFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(() => toForm(fields, initial));
  const [hidden, setHidden] = useState(initialHidden);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState({ ok: true, text: "" });
  const [dirty, setDirty] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (name: string, value: unknown) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setDirty(true);
    setStatus({ ok: true, text: "" });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    start(async () => {
      const data = fromForm(fields, values);
      try {
        const result =
          target.type === "settings"
            ? await saveSettings(target.section, data)
            : await saveItem(target.kind, target.id, data, hidden);
        if (!result.ok) {
          setErrors(result.errors ?? {});
          setStatus({ ok: false, text: result.message });
          return;
        }
        setErrors({});
        setDirty(false);
        setStatus({ ok: true, text: "Saved. The website is updated." });
        if (target.type === "item" && !target.id) {
          router.replace(`/admin/${target.kind}`);
        }
      } catch {
        setStatus({
          ok: false,
          text: "Couldn't save. Check your connection, then try again.",
        });
      }
    });
  };

  return (
    <form className="admin-form" onSubmit={submit} noValidate>
      {fields.map((field) => (
        <FieldInput
          key={field.name}
          field={field}
          value={values[field.name]}
          error={errors[field.name]}
          onChange={(value) => change(field.name, value)}
          onUploading={setUploading}
        />
      ))}
      {target.type === "item" && (
        <label className="admin-check">
          <input
            type="checkbox"
            checked={hidden}
            onChange={(event) => {
              setHidden(event.target.checked);
              setDirty(true);
            }}
          />
          Hide this from the website
        </label>
      )}
      <div className="admin-save">
        <button
          type="submit"
          className="btn solid"
          disabled={pending || uploading}
        >
          {pending ? "Saving…" : "Save"}
        </button>
        <p role="status" className={status.ok ? "muted" : "admin-error"}>
          {status.text || (dirty ? "You have unsaved changes." : "")}
        </p>
      </div>
    </form>
  );
}
