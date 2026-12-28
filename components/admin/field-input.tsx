"use client";

import { FileInput } from "@/components/admin/file-input";
import { RowsInput, type RowValue } from "@/components/admin/rows-input";
import type { Field } from "@/lib/admin-fields";

type FieldInputProps = {
  field: Field;
  value: unknown;
  error?: string;
  onChange: (value: unknown) => void;
  onUploading: (uploading: boolean) => void;
};

export function FieldInput({
  field,
  value,
  error,
  onChange,
  onUploading,
}: FieldInputProps) {
  const id = `field-${field.name}`;
  const shared = {
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": `${id}-help`,
  };
  const text = {
    ...shared,
    value: String(value ?? ""),
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => onChange(event.target.value),
  };

  const control = () => {
    switch (field.type) {
      case "long":
        return <textarea {...text} rows={4} />;
      case "select":
        return (
          <select {...text}>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case "rows":
        return (
          <RowsInput
            id={id}
            columns={field.columns ?? []}
            rows={value as RowValue[]}
            onChange={onChange}
          />
        );
      case "image":
      case "resume":
        return (
          <FileInput
            {...shared}
            kind={field.type}
            url={String(value ?? "")}
            onChange={onChange}
            onUploading={onUploading}
          />
        );
      default:
        return <input {...text} type="text" />;
    }
  };

  const grouped = field.type === "rows";
  return (
    <div
      className="admin-field"
      role={grouped ? "group" : undefined}
      aria-labelledby={grouped ? `${id}-label` : undefined}
    >
      {grouped ? (
        <span id={`${id}-label`} className="strong">
          {field.label}
        </span>
      ) : (
        <label htmlFor={id} className="strong">
          {field.label}
        </label>
      )}
      {control()}
      <span id={`${id}-help`} className="note">
        {error && <span className="admin-error">{error} </span>}
        {field.help}
      </span>
    </div>
  );
}
