type SectionProps = {
  id: string;
  title: string;
  intro: string;
  /** Use the alternate background, which widens to full width on scroll. */
  band?: boolean;
  children: React.ReactNode;
};

export function Section({ id, title, intro, band, children }: SectionProps) {
  return (
    <section
      id={id}
      className={band ? "sheet" : undefined}
      style={
        band ? ({ "--sheet": "var(--band)" } as React.CSSProperties) : undefined
      }
    >
      <div className="wrap sec">
        <div className="head" data-reveal="">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
