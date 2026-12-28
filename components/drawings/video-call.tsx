export function VideoCall() {
  return (
    <svg
      role="img"
      aria-label="Four people on a video call, with the speaker outlined"
      viewBox="-30 -20 620 430"
      className="art fill"
    >
      <g fill="#F0FFF0" fillOpacity="0.16">
        <rect x="24" y="16" width="250" height="160" rx="10" />
        <rect x="286" y="16" width="250" height="160" rx="10" />
        <rect x="24" y="188" width="250" height="160" rx="10" />
        <rect x="286" y="188" width="250" height="160" rx="10" />
      </g>
      <g fill="#F0FFF0">
        <circle cx="149" cy="78" r="24" />
        <path d="M101 176a48 48 0 0 1 96 0z" />
        <circle cx="411" cy="78" r="24" />
        <path d="M363 176a48 48 0 0 1 96 0z" />
        <circle cx="149" cy="250" r="24" />
        <path d="M101 348a48 48 0 0 1 96 0z" />
        <circle cx="411" cy="250" r="24" />
        <path d="M363 348a48 48 0 0 1 96 0z" />
      </g>
      <rect
        className="speak"
        x="24"
        y="16"
        width="250"
        height="160"
        rx="10"
        fill="none"
        stroke="#F0FFF0"
        strokeWidth="4"
      />
      <g fill="#F0FFF0">
        <circle cx="256" cy="376" r="7" />
        <circle cx="280" cy="376" r="7" />
        <circle cx="304" cy="376" r="7" />
      </g>
    </svg>
  );
}
