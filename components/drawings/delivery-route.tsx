export function DeliveryRoute() {
  return (
    <svg
      role="img"
      aria-label="A delivery route drawn across city blocks"
      viewBox="0 0 560 390"
      preserveAspectRatio="xMidYMid slice"
      className="art fill"
    >
      <g fill="var(--line)">
        <rect x="-40" y="-30" width="150" height="120" rx="8" />
        <rect x="134" y="-30" width="130" height="120" rx="8" />
        <rect x="288" y="-30" width="170" height="120" rx="8" />
        <rect x="482" y="-30" width="150" height="120" rx="8" />
        <rect x="-40" y="114" width="150" height="150" rx="8" />
        <rect x="134" y="114" width="130" height="150" rx="8" />
        <rect x="288" y="114" width="170" height="150" rx="8" />
        <rect x="482" y="114" width="150" height="150" rx="8" />
        <rect x="-40" y="288" width="150" height="140" rx="8" />
        <rect x="134" y="288" width="130" height="140" rx="8" />
        <rect x="288" y="288" width="170" height="140" rx="8" />
        <rect x="482" y="288" width="150" height="140" rx="8" />
      </g>
      <path
        className="route"
        d="M122 330V276H276V102H470V60"
        pathLength="1"
        strokeDasharray="1"
        fill="none"
        stroke="var(--acc)"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <circle
        cx="122"
        cy="330"
        r="14"
        fill="var(--bg)"
        stroke="var(--acc)"
        strokeWidth="8"
      />
      <circle cx="470" cy="60" r="19" fill="var(--acc)" />
      <circle cx="470" cy="60" r="7" fill="var(--bg)" />
    </svg>
  );
}
