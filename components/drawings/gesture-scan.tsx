export function GestureScan() {
  return (
    <svg
      role="img"
      aria-label="Rock, paper and scissors as simple shapes, with a detection frame moving between them"
      viewBox="0 0 560 390"
      className="art fill"
    >
      <circle cx="110" cy="195" r="44" fill="currentColor" />
      <rect x="238" y="151" width="84" height="88" rx="6" fill="currentColor" />
      <g
        stroke="currentColor"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M420 160 478 230M480 160 422 230" />
      </g>
      <path
        className="scan"
        d="M40 150V125H65M155 125H180V150M180 240V265H155M65 265H40V240"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  );
}
