const steps = ["Lint", "Types", "Build", "Live"];

/** A terminal where each release step is ticked off in turn. */
export function DeployLog() {
  return (
    <svg
      role="img"
      aria-label="A terminal showing a push that passes lint, types and build, then goes live"
      viewBox="0 0 560 390"
      preserveAspectRatio="xMidYMid slice"
      className="art fill"
      fontFamily="ui-monospace, Consolas, Menlo, monospace"
      fontSize="26"
    >
      <rect x="90" y="50" width="380" height="290" rx="14" fill="#0C1A16" />
      <g fill="#86DDB4">
        <circle cx="116" cy="76" r="6" />
        <circle cx="136" cy="76" r="6" fillOpacity="0.6" />
        <circle cx="156" cy="76" r="6" fillOpacity="0.3" />
      </g>
      <text x="116" y="132" fill="#F0FFF0">
        $ git push
      </text>
      {steps.map((step, i) => (
        <g
          key={step}
          className="log-step"
          style={{ animationDelay: `${i * 0.9}s` }}
        >
          <path
            d={`M118 ${170 + i * 42}l8 8 15 -17`}
            fill="none"
            stroke="#86DDB4"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="160" y={180 + i * 42} fill="#F0FFF0">
            {step}
          </text>
        </g>
      ))}
    </svg>
  );
}
