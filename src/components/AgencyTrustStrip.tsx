import type { ReactNode } from "react";
import styles from "./HomeSections.module.css";

/**
 * Bespoke typographic wordmarks for fictional agencies. Each mark is pure
 * inline SVG drawn in `currentColor`, so the strip stays muted slate and
 * ships zero external images. `textLength` pins each word to a fixed width
 * so the marks render consistently whatever fallback font is resolved.
 */

interface Wordmark {
  name: string;
  width: number;
  art: ReactNode;
}

const serif = "'Iowan Old Style', 'Palatino Linotype', Georgia, 'Times New Roman', serif";
const sans = "var(--font-sans), 'Helvetica Neue', Arial, sans-serif";
const mono = "var(--font-mono), ui-monospace, Menlo, monospace";

const wordmarks: Wordmark[] = [
  {
    name: "Atelier Moreau",
    width: 150,
    art: (
      <>
        <path d="M3 22 11 5l8 17M6.5 15h9" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        <text x="26" y="20" style={{ fontFamily: serif }} fontSize="16" fontStyle="italic" textLength="122" lengthAdjust="spacingAndGlyphs" fill="currentColor">
          Atelier Moreau
        </text>
      </>
    ),
  },
  {
    name: "Studio Vesper",
    width: 148,
    art: (
      <>
        <circle cx="12" cy="14" r="8.5" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M12 5.5a8.5 8.5 0 0 0 0 17 6 6 0 0 1 0-17Z" fill="currentColor" />
        <text x="27" y="19.5" style={{ fontFamily: sans }} fontSize="14.5" fontWeight="700" letterSpacing="-0.02em" textLength="119" lengthAdjust="spacingAndGlyphs" fill="currentColor">
          Studio Vesper
        </text>
      </>
    ),
  },
  {
    name: "Kestrel Digital",
    width: 160,
    art: (
      <>
        <path d="M3 20 12 6l3 7 7-4-6 13H3Z" fill="currentColor" />
        <text x="28" y="19.5" style={{ fontFamily: sans }} fontSize="14" fontWeight="600" textLength="130" lengthAdjust="spacingAndGlyphs" fill="currentColor">
          Kestrel
          <tspan fontWeight="400"> Digital</tspan>
        </text>
      </>
    ),
  },
  {
    name: "Nordic Form",
    width: 150,
    art: (
      <>
        <rect x="3" y="5" width="17" height="17" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M3 22 20 5" stroke="currentColor" strokeWidth="1.8" />
        <text x="28" y="18.5" style={{ fontFamily: sans }} fontSize="11.5" fontWeight="600" letterSpacing="0.22em" textLength="120" lengthAdjust="spacingAndGlyphs" fill="currentColor">
          NORDIC FORM
        </text>
      </>
    ),
  },
  {
    name: "Boreal Lab",
    width: 124,
    art: (
      <>
        <path d="M4 22h16M7 22V12M12 22V6M17 22v-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <text x="27" y="19" style={{ fontFamily: mono }} fontSize="14" fontWeight="500" textLength="95" lengthAdjust="spacingAndGlyphs" fill="currentColor">
          boreal.lab
        </text>
      </>
    ),
  },
];

export default function AgencyTrustStrip() {
  return (
    <section className={styles.trust} aria-labelledby="trust-title">
      <div className={`container ${styles.trustInner}`}>
        <h2 id="trust-title" className={styles.trustTitle}>
          Used by independent studios and product teams
        </h2>
        <ul className={styles.trustLogos}>
          {wordmarks.map((mark) => (
            <li key={mark.name}>
              <svg
                className={styles.wordmark}
                width={mark.width}
                height="28"
                viewBox={`0 0 ${mark.width} 28`}
                role="img"
                aria-label={mark.name}
                focusable="false"
              >
                {mark.art}
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
