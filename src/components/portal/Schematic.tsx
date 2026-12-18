import type { ReactElement } from "react";
import type { FileIconType, ProjectFile, WireframeKind } from "@/data/portalData";

/**
 * Inline SVG schematics used for deliverable thumbnails and file previews.
 * Everything is drawn in a shared 240×150 viewBox so thumbnails line up.
 */

export type SchematicKind = WireframeKind | "spreadsheet" | "code" | "archive" | "contract";

const C = {
  canvas: "#F8FAFC",
  paper: "#FFFFFF",
  line: "#E2E8F0",
  strong: "#CBD5E1",
  muted: "#94A3B8",
  ink: "#0F172A",
  cobalt: "#2563EB",
  cobaltSoft: "#DBEAFE",
  green: "#15803D",
  amber: "#B45309",
  red: "#B91C1C",
};

function PageLayout() {
  return (
    <g>
      <rect x="20" y="12" width="200" height="126" rx="6" fill={C.paper} stroke={C.strong} />
      <rect x="20" y="12" width="200" height="12" rx="6" fill={C.line} />
      <circle cx="28" cy="18" r="2" fill={C.muted} />
      <circle cx="35" cy="18" r="2" fill={C.muted} />
      <rect x="30" y="32" width="180" height="42" rx="4" fill={C.cobaltSoft} />
      <rect x="40" y="44" width="70" height="7" rx="2" fill={C.cobalt} />
      <rect x="40" y="56" width="48" height="5" rx="2" fill={C.muted} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={30 + i * 61} y="82" width="54" height="30" rx="3" fill={C.canvas} stroke={C.line} />
          <rect x={30 + i * 61} y="116" width="40" height="4" rx="2" fill={C.strong} />
        </g>
      ))}
      <rect x="30" y="126" width="180" height="6" rx="2" fill={C.line} />
    </g>
  );
}

function TokenGrid() {
  const swatches = ["#0F172A", "#2563EB", "#93C5FD", "#15803D", "#B45309", "#E2E8F0"];
  return (
    <g>
      <rect x="20" y="12" width="200" height="126" rx="6" fill={C.paper} stroke={C.strong} />
      {swatches.map((fill, i) => (
        <rect
          key={fill}
          x={32 + (i % 3) * 34}
          y={26 + Math.floor(i / 3) * 34}
          width="28"
          height="28"
          rx="5"
          fill={fill}
          stroke={C.line}
        />
      ))}
      <rect x="32" y="102" width="96" height="4" rx="2" fill={C.line} />
      <rect x="32" y="112" width="70" height="4" rx="2" fill={C.line} />
      <rect x="32" y="122" width="84" height="4" rx="2" fill={C.line} />
      {[22, 17, 13, 10, 8, 6].map((h, i, arr) => {
        const y = 26 + arr.slice(0, i).reduce((s, v) => s + v + 5, 0);
        return <rect key={h} x="144" y={y} width={64 - i * 6} height={h} rx="2" fill={i === 0 ? C.ink : C.muted} />;
      })}
    </g>
  );
}

function DocumentPage() {
  return (
    <g>
      <rect x="86" y="10" width="96" height="130" rx="4" fill={C.canvas} stroke={C.line} />
      <rect x="72" y="6" width="96" height="130" rx="4" fill={C.paper} stroke={C.strong} />
      <rect x="84" y="20" width="22" height="22" rx="4" fill={C.ink} />
      <rect x="84" y="52" width="64" height="8" rx="2" fill={C.ink} />
      <rect x="84" y="64" width="44" height="5" rx="2" fill={C.muted} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x="84" y={80 + i * 8} width="34" height="3.5" rx="1.5" fill={C.line} />
          <rect x="122" y={80 + i * 8} width="34" height="3.5" rx="1.5" fill={C.line} />
        </g>
      ))}
    </g>
  );
}

function Contract() {
  return (
    <g>
      <rect x="72" y="6" width="96" height="138" rx="4" fill={C.paper} stroke={C.strong} />
      <rect x="84" y="18" width="56" height="7" rx="2" fill={C.ink} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x="84" y={34 + i * 8} width={i % 3 === 2 ? 52 : 72} height="3.5" rx="1.5" fill={C.line} />
      ))}
      <path d="M86 122c6-8 10 4 16-2s8-6 12 0" stroke={C.cobalt} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <rect x="84" y="128" width="40" height="1.5" fill={C.strong} />
      <circle cx="146" cy="124" r="9" fill="none" stroke={C.green} strokeWidth="1.6" />
      <path d="m141.5 124 3 3 5.5-6" stroke={C.green} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

function MobileNav() {
  return (
    <g>
      <rect x="88" y="4" width="64" height="142" rx="10" fill={C.paper} stroke={C.strong} />
      <rect x="110" y="9" width="20" height="3" rx="1.5" fill={C.strong} />
      <rect x="94" y="18" width="52" height="12" rx="3" fill={C.canvas} stroke={C.line} />
      <rect x="98" y="22" width="18" height="4" rx="2" fill={C.ink} />
      <path d="M134 22.5h7M134 25.5h7" stroke={C.ink} strokeWidth="1.3" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="94" y={38 + i * 16} width="52" height="12" rx="3" fill={i === 1 ? C.cobaltSoft : C.paper} stroke={C.line} />
          <rect x="99" y={42 + i * 16} width={22 + (i % 3) * 6} height="4" rx="2" fill={i === 1 ? C.cobalt : C.muted} />
        </g>
      ))}
      <rect x="94" y="122" width="52" height="14" rx="7" fill={C.cobalt} />
      <rect x="108" y="127" width="24" height="4" rx="2" fill={C.paper} />
    </g>
  );
}

function Spreadsheet() {
  return (
    <g>
      <rect x="24" y="14" width="192" height="122" rx="5" fill={C.paper} stroke={C.strong} />
      <rect x="24" y="14" width="192" height="16" rx="5" fill={C.canvas} />
      {[0, 1, 2, 3, 4, 5, 6].map((r) => (
        <line key={`r${r}`} x1="24" x2="216" y1={30 + r * 15} y2={30 + r * 15} stroke={C.line} />
      ))}
      {[64, 112, 160].map((x) => (
        <line key={`c${x}`} x1={x} x2={x} y1="14" y2="136" stroke={C.line} />
      ))}
      {[0, 1, 2].map((c) => (
        <rect key={`h${c}`} x={30 + c * 48} y="19" width="24" height="5" rx="2" fill={C.green} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <g key={`d${r}`}>
          <rect x="30" y={35 + r * 15} width="26" height="4" rx="2" fill={C.muted} />
          <rect x="70" y={35 + r * 15} width={20 + ((r * 7) % 18)} height="4" rx="2" fill={C.line} />
          <rect x="118" y={35 + r * 15} width={16 + ((r * 5) % 20)} height="4" rx="2" fill={C.line} />
          <rect x="166" y={35 + r * 15} width="30" height="4" rx="2" fill={r % 2 ? C.cobaltSoft : C.line} />
        </g>
      ))}
    </g>
  );
}

function Code() {
  const lines: [number, number, string][] = [
    [0, 10, C.ink],
    [1, 46, C.cobalt],
    [2, 70, C.muted],
    [2, 62, C.muted],
    [2, 80, C.muted],
    [1, 8, C.cobalt],
    [1, 52, C.cobalt],
    [2, 74, C.green],
    [2, 58, C.green],
    [1, 8, C.cobalt],
    [0, 10, C.ink],
  ];
  return (
    <g>
      <rect x="24" y="12" width="192" height="126" rx="6" fill={C.ink} />
      {lines.map(([indent, width, fill], i) => (
        <g key={i}>
          <rect x="34" y={22 + i * 10} width="8" height="4" rx="1" fill="#334155" />
          <rect x={50 + indent * 12} y={22 + i * 10} width={width} height="4" rx="2" fill={fill === C.ink ? "#E2E8F0" : fill} opacity="0.9" />
        </g>
      ))}
    </g>
  );
}

function Archive() {
  return (
    <g>
      {[2, 1, 0].map((i) => (
        <rect
          key={i}
          x={70 + i * 10}
          y={18 + i * 8}
          width="80"
          height="100"
          rx="5"
          fill={C.paper}
          stroke={C.strong}
        />
      ))}
      <rect x="70" y="18" width="80" height="100" rx="5" fill={C.paper} stroke={C.strong} />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={i % 2 ? 108 : 102} y={24 + i * 8} width="8" height="6" rx="1" fill={C.amber} opacity="0.75" />
      ))}
      <rect x="100" y="74" width="20" height="16" rx="3" fill="none" stroke={C.amber} strokeWidth="1.6" />
      <text x="110" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fill={C.muted} fontFamily="ui-sans-serif, system-ui, sans-serif">
        SVG · PNG · EPS
      </text>
    </g>
  );
}

const renderers: Record<SchematicKind, () => ReactElement> = {
  "page-layout": PageLayout,
  "token-grid": TokenGrid,
  document: DocumentPage,
  "mobile-nav": MobileNav,
  spreadsheet: Spreadsheet,
  code: Code,
  archive: Archive,
  contract: Contract,
};

export function Schematic({
  kind,
  label,
  className,
}: {
  kind: SchematicKind;
  /** Accessible description. Omit to render decoratively. */
  label?: string;
  className?: string;
}) {
  const Render = renderers[kind];
  return (
    <svg
      className={className}
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid meet"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <rect width="240" height="150" fill={C.canvas} />
      <Render />
    </svg>
  );
}

const fileSchematic: Record<FileIconType, SchematicKind> = {
  figma: "page-layout",
  pdf: "document",
  archive: "archive",
  doc: "contract",
  sheet: "spreadsheet",
  image: "token-grid",
  code: "code",
};

export function schematicForFile(file: ProjectFile): SchematicKind {
  if (file.category === "Contracts") return "contract";
  if (file.id === "file-02") return "mobile-nav";
  return fileSchematic[file.iconType];
}
