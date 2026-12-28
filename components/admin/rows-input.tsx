"use client";

import type { Field } from "@/lib/admin-fields";

export type RowValue = Record<string, string>;

type RowsInputProps = {
  id: string;
  columns: NonNullable<Field["columns"]>;
  rows: RowValue[];
  onChange: (rows: RowValue[]) => void;
};

/** A list of small groups of text, such as the details under a job. */
export function RowsInput({ id, columns, rows, onChange }: RowsInputProps) {
  const edit = (index: number, name: string, value: string) =>
    onChange(rows.map((r, i) => (i === index ? { ...r, [name]: value } : r)));
  const empty = Object.fromEntries(columns.map((column) => [column.name, ""]));

  return (
    <>
      {rows.map((row, index) => (
        <div key={index} className="admin-rows">
          {columns.map((column) => {
            const Control = column.long ? "textarea" : "input";
            const inputId = `${id}-${index}-${column.name}`;
            return (
              <div key={column.name} className="admin-field">
                <label htmlFor={inputId} className="note">
                  {column.label}
                </label>
                <Control
                  id={inputId}
                  value={row[column.name] ?? ""}
                  onChange={(event) =>
                    edit(index, column.name, event.target.value)
                  }
                />
              </div>
            );
          })}
          <button
            type="button"
            className="btn ghost btn-small"
            aria-label={`Remove row ${index + 1}`}
            onClick={() => onChange(rows.filter((_, i) => i !== index))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn ghost btn-small admin-add"
        onClick={() => onChange([...rows, empty])}
      >
        Add a row
      </button>
    </>
  );
}
