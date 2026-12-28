type SignProps = {
  x: number;
  label: string;
  delay: string;
  children: React.ReactNode;
};

/** A hand and its name. The delay lines it up with the moving detection frame. */
function Sign({ x, label, delay, children }: SignProps) {
  return (
    <g transform={`translate(${x} 180)`}>
      <g className="sign" style={{ animationDelay: delay }}>
        {children}
        <text y="104" fontSize="24" fontWeight="600" fill="currentColor">
          {label}
        </text>
      </g>
    </g>
  );
}

const palm = <rect x="-26" y="-6" width="52" height="50" rx="17" />;
const folds = { stroke: "var(--ink)", strokeWidth: 4 };

export function GestureScan() {
  return (
    <svg
      role="img"
      aria-label="Hands showing rock, paper and scissors, with a detection frame moving between them"
      viewBox="0 0 560 390"
      className="art fill"
      fill="currentColor"
      stroke="none"
      strokeLinecap="round"
      fontFamily="inherit"
      textAnchor="middle"
    >
      <Sign x={110} label="Rock" delay="0s">
        <rect x="-33" y="-28" width="66" height="70" rx="22" />
        <path d="M-16-26V-6M0-26V-6M16-26V-6M-32 10H6" {...folds} />
      </Sign>
      <Sign x={280} label="Paper" delay="-5.3s">
        {palm}
        <path
          d="M-20 4V-32M-6.7 4V-44M6.7 4V-42M20 4V-30M-20 24-40 6"
          stroke="currentColor"
          strokeWidth="11.5"
        />
      </Sign>
      <Sign x={450} label="Scissors" delay="-2.6s">
        {palm}
        <path
          d="M-9 4-21-44M9 4 21-44"
          stroke="currentColor"
          strokeWidth="13"
        />
        <path d="M-24 18H8M10 6V16" {...folds} />
      </Sign>
      <path
        className="scan"
        d="M40 135V110H65M155 110H180V135M180 225V250H155M65 250H40V225"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  );
}
