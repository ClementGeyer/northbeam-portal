import type { FileIconType } from "@/data/portalData";

type IconProps = { size?: number; className?: string };

function base(size: number, className?: string) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    className,
  };
}

export function TimelineIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M4 4.5h12M4 10h12M4 15.5h12" opacity="0.35" />
      <circle cx="6" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="11" cy="10" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="15" cy="15.5" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ApprovalsIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <rect x="3" y="3" width="14" height="14" rx="3" />
      <path d="m6.8 10.2 2.2 2.2 4.3-4.6" />
    </svg>
  );
}

export function InvoicesIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M5 2.8h10v14.4l-2.5-1.5-2.5 1.5-2.5-1.5L5 17.2Z" />
      <path d="M7.5 7h5M7.5 10h5M7.5 13h3" />
    </svg>
  );
}

export function FilesIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M2.8 5.5A1.7 1.7 0 0 1 4.5 3.8h3.3l1.7 2h6A1.7 1.7 0 0 1 17.2 7.5v7a1.7 1.7 0 0 1-1.7 1.7h-11a1.7 1.7 0 0 1-1.7-1.7Z" />
    </svg>
  );
}

export function SearchIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.6 3.6" />
    </svg>
  );
}

export function CloseIcon({ size = 18, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="m5 5 10 10M15 5 5 15" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M16 10H4M9 5l-5 5 5 5" />
    </svg>
  );
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={2.2}>
      <path d="m4.5 10.5 3.6 3.6 7.4-8" />
    </svg>
  );
}

export function LinkIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M8.5 11.5a3.2 3.2 0 0 0 4.6 0l2.6-2.6a3.2 3.2 0 0 0-4.6-4.6l-1 1" />
      <path d="M11.5 8.5a3.2 3.2 0 0 0-4.6 0l-2.6 2.6a3.2 3.2 0 0 0 4.6 4.6l1-1" />
    </svg>
  );
}

export function EyeIcon({ size = 16, className }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M1.8 10S4.8 4.5 10 4.5 18.2 10 18.2 10 15.2 15.5 10 15.5 1.8 10 1.8 10Z" />
      <circle cx="10" cy="10" r="2.5" />
    </svg>
  );
}

const fileIconColor: Record<FileIconType, string> = {
  figma: "#7C3AED",
  pdf: "#DC2626",
  archive: "#B45309",
  doc: "#2563EB",
  sheet: "#15803D",
  image: "#0891B2",
  code: "#475569",
};

const fileIconLabel: Record<FileIconType, string> = {
  figma: "FIG",
  pdf: "PDF",
  archive: "ZIP",
  doc: "DOC",
  sheet: "XLS",
  image: "IMG",
  code: "JSON",
};

export function FileTypeIcon({ type, size = 36 }: { type: FileIconType; size?: number }) {
  const color = fileIconColor[type];
  const label = fileIconLabel[type];
  const wide = label.length > 3;
  return (
    <svg
      width={size * (28 / 32)}
      height={size}
      viewBox="0 0 28 32"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 1.5h13.5L25.5 9.5V29a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 29V3A1.5 1.5 0 0 1 4 1.5Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
      />
      <path d="M17.5 1.5V8a1.5 1.5 0 0 0 1.5 1.5h6.5" fill="none" stroke="#CBD5E1" />
      <rect x="0.5" y="16" width={wide ? 22 : 18} height="10" rx="2" fill={color} />
      <text
        x={wide ? 11.5 : 9.5}
        y="23.4"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="700"
        fill="#FFFFFF"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}
