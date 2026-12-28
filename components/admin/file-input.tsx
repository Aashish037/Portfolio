"use client";

import { useState } from "react";
import { uploadFile } from "@/app/admin/actions";
import { resizeImage } from "@/lib/resize-image";

type FileInputProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string;
  kind: "image" | "resume";
  url: string;
  onChange: (url: string) => void;
  onUploading: (uploading: boolean) => void;
};

export function FileInput({
  kind,
  url,
  onChange,
  onUploading,
  ...input
}: FileInputProps) {
  const [message, setMessage] = useState("");

  const upload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const field = event.target;
    const file = field.files?.[0];
    if (!file) return;
    onUploading(true);
    setMessage("Uploading…");
    try {
      const form = new FormData();
      form.set("kind", kind);
      form.set("file", kind === "image" ? await resizeImage(file) : file);
      const result = await uploadFile(form);
      if (result.ok && result.url) {
        onChange(result.url);
        setMessage("Uploaded. Press Save to use it.");
      } else if (!result.ok) {
        setMessage(result.message);
      }
    } catch {
      setMessage(
        kind === "image"
          ? "This image couldn't be used. Try a JPG or PNG."
          : "This file couldn't be uploaded. Use a PDF smaller than 4 MB.",
      );
    } finally {
      field.value = "";
      onUploading(false);
    }
  };

  return (
    <div className="admin-file">
      {kind === "image" && url && (
        <div className="frame admin-preview">
          {/* eslint-disable-next-line @next/next/no-img-element -- a preview of the exact uploaded file */}
          <img src={url} alt="" className="thumb" />
        </div>
      )}
      {kind === "resume" && url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <span className="ul">Open the current resume</span>
        </a>
      )}
      <input
        {...input}
        type="file"
        accept={kind === "image" ? "image/*" : "application/pdf"}
        onChange={upload}
      />
      {kind === "image" && url && (
        <button
          type="button"
          className="btn ghost btn-small"
          onClick={() => {
            onChange("");
            setMessage("Removed. Press Save to confirm.");
          }}
        >
          Remove the image
        </button>
      )}
      <span role="status" className="note">
        {message}
      </span>
    </div>
  );
}
