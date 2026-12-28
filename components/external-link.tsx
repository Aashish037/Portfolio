type ExternalLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function ArrowIcon() {
  return (
    <svg
      className="arr"
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
    >
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}
