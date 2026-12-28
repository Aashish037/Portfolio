/** Renders text from the saved content, keeping [bracketed] words on one line. */
export function Copy({ text }: { text: string }) {
  return text.split(/\[(.+?)\]/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
