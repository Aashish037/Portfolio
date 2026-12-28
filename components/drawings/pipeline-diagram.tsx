const checks = [
  { label: "Lint", y: 90 },
  { label: "Types", y: 210 },
  { label: "Build", y: 330 },
];

/** How a change goes live: next build runs all three checks, and any failure stops the release. */
export function PipelineDiagram() {
  const routes = checks.map(({ y }) => ({
    y,
    into: `M128 210H168V${y}H208`,
    out: `M312 ${y}H352V210H392`,
  }));

  return (
    <svg
      role="img"
      aria-label="Diagram: a push goes through lint, type and build checks, and then goes live."
      viewBox="0 0 520 420"
      className="diagram"
      fontFamily="inherit"
      fontSize="18"
      textAnchor="middle"
    >
      <g fill="none" stroke="#F0FFF0" strokeWidth="2" strokeOpacity="0.45">
        {routes.map(({ y, into, out }) => (
          <path key={y} d={into + out} />
        ))}
      </g>
      <g fill="none" stroke="#F0FFF0" strokeWidth="6">
        {routes.map(({ y, into, out }) => (
          <g key={y}>
            <path className="pulse" d={into} pathLength="1" />
            <path className="pulse pulse-late" d={out} pathLength="1" />
          </g>
        ))}
      </g>
      <g fill="var(--fill)" stroke="#F0FFF0" strokeWidth="2">
        <rect x="24" y="178" width="104" height="64" rx="8" />
        {checks.map(({ y }) => (
          <rect key={y} x="208" y={y - 32} width="104" height="64" rx="8" />
        ))}
      </g>
      <rect x="392" y="178" width="104" height="64" rx="8" fill="#F0FFF0" />
      <g>
        <text x="76" y="216" fill="#F0FFF0">
          Push
        </text>
        {checks.map(({ label, y }) => (
          <text key={y} x="260" y={y + 6} fill="#F0FFF0">
            {label}
          </text>
        ))}
        <text x="444" y="216" fill="#0C1A16">
          Live
        </text>
      </g>
    </svg>
  );
}
