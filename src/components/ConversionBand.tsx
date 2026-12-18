import Link from "next/link";
import styles from "./HomeSections.module.css";

const highlights = [
  { title: "Zero client logins required via magic links", detail: "Clients open a signed link from their inbox — no passwords to manage." },
  { title: "Custom agency domain", detail: "Serve the portal from your own subdomain, with your logo and colours." },
  { title: "Exports to CSV & PDF", detail: "Invoices, approval logs and timelines export cleanly for finance and legal." },
];

export default function ConversionBand() {
  return (
    <section className={styles.cta} aria-labelledby="cta-title">
      <div className={`container ${styles.ctaInner}`}>
        <div className={styles.ctaHead}>
          <h2 id="cta-title" className={styles.sectionTitle}>
            See a full client engagement in two minutes.
          </h2>
          <p className={styles.sectionLead}>
            Click through a live sample portal for Atelier Moreau, then size a plan for your studio.
          </p>
        </div>
        <ul className={styles.highlights}>
          {highlights.map((h) => (
            <li key={h.title} className={styles.highlight}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
                <circle cx="10" cy="10" r="9" style={{ fill: "var(--accent-cobalt-soft)" }} />
                <path d="m6 10.2 2.6 2.6L14 7.4" style={{ stroke: "var(--accent-cobalt)" }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <strong className={styles.highlightTitle}>{h.title}</strong>
                <span className={styles.highlightDetail}>{h.detail}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className={styles.ctaActions}>
          <Link href="/demo/" className={styles.primary}>
            Launch Interactive Demo
          </Link>
          <Link href="/pricing/" className={styles.secondary}>
            See Pricing &amp; Calculator
          </Link>
        </div>
      </div>
    </section>
  );
}
