export function TenantDiagram() {
  return (
    <svg
      role="img"
      aria-label="Diagram: requests from tenants A, B and C each pass a permission check and reach only their own data. A request from tenant B for tenant C’s data is blocked."
      viewBox="0 0 520 420"
      className="diagram"
      fontFamily="inherit"
      fontSize="18"
      textAnchor="middle"
    >
      <g stroke="#F0FFF0" strokeOpacity="0.45" strokeWidth="2">
        <path d="M128 90H392M128 210H392M128 330H392" />
      </g>
      <g fill="#F0FFF0">
        <circle className="req" cx="134" cy="90" r="6" />
        <circle
          className="req"
          cx="134"
          cy="210"
          r="6"
          style={{ animationDelay: "-1.4s" }}
        />
        <circle
          className="req"
          cx="134"
          cy="330"
          r="6"
          style={{ animationDelay: "-2.8s" }}
        />
      </g>
      <g fill="none" stroke="#F0FFF0" strokeWidth="2">
        <path d="M280 212 312 256" strokeDasharray="5 5" />
        <path
          d="M307 256 319 268M319 256 307 268"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <text x="358" y="277" fill="#F0FFF0">
        Blocked
      </text>
      <g fill="var(--fill)" stroke="#F0FFF0" strokeWidth="2">
        <rect x="24" y="58" width="104" height="64" rx="8" />
        <rect x="24" y="178" width="104" height="64" rx="8" />
        <rect x="24" y="298" width="104" height="64" rx="8" />
      </g>
      <g fill="#F0FFF0">
        <rect x="238" y="40" width="44" height="340" rx="8" />
        <rect x="392" y="58" width="104" height="64" rx="8" />
        <rect x="392" y="178" width="104" height="64" rx="8" />
        <rect x="392" y="298" width="104" height="64" rx="8" />
      </g>
      <g fill="#F0FFF0">
        <text x="76" y="96">
          Tenant A
        </text>
        <text x="76" y="216">
          Tenant B
        </text>
        <text x="76" y="336">
          Tenant C
        </text>
      </g>
      <g fill="#0C1A16">
        <text x="444" y="96">
          Data A
        </text>
        <text x="444" y="216">
          Data B
        </text>
        <text x="444" y="336">
          Data C
        </text>
        <text transform="translate(266 210) rotate(-90)">Permission check</text>
      </g>
    </svg>
  );
}
