interface LogoMarkProps {
  size?: number;
  className?: string;
}

/** Geometric Northbeam mark: a cobalt tile with a rising beam and north point. */
export default function LogoMark({ size = 28, className }: LogoMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="8" fill="#2563EB" />
      <path d="M9 23V9l14 14V9" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="23" cy="9" r="2.25" fill="#BFDBFE" />
    </svg>
  );
}
