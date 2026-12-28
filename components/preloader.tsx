/** CSS-only intro screen. It never waits for loading and is skipped after the first view of a session. */
export function Preloader({ name }: { name: string }) {
  return (
    <div className="load" aria-hidden="true">
      <div className="load-inner">
        <span className="load-name">
          <span className="ltr">{name}</span>
        </span>
        <span className="bar" />
      </div>
    </div>
  );
}
