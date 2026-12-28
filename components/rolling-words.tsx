const SECONDS_PER_WORD = 2.75;

/** Each word holds, then slides to the next. The steps depend on how many words there are. */
function keyframes(count: number) {
  const steps = Array.from({ length: count }, (_, i) => {
    const from = (i / count) * 100;
    const to = ((i + 0.8) / count) * 100;
    return `${from}%,${to}%{transform:translateY(${(-100 * i) / (count + 1)}%)}`;
  });
  const end = `100%{transform:translateY(${(-100 * count) / (count + 1)}%)}`;
  return `@keyframes roll-words{${steps.join("")}${end}}`;
}

export function RollingWords({ words }: { words: string[] }) {
  if (words.length < 2) return <span className="block">{words[0]}</span>;
  // The first word is repeated at the end so the loop has no visible jump.
  const loop = [...words, words[0]];

  return (
    <>
      <style>{keyframes(words.length)}</style>
      <span
        className="roll block"
        style={{
          animationName: "roll-words",
          animationDuration: `${words.length * SECONDS_PER_WORD}s`,
        }}
      >
        {loop.map((word, i) => (
          <span key={i} className="block">
            {word}
          </span>
        ))}
      </span>
    </>
  );
}
