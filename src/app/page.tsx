import Link from "next/link";
import styles from "./placeholder.module.css";

export default function HomePage() {
  return (
    <section id="workflow" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>Client portal for agencies</span>
        <h1 className={styles.title}>One calm place for every client engagement.</h1>
        <p className={styles.lead}>
          Timelines, deliverable approvals, invoices and files — shared with your clients in a crisp, branded
          workspace. The full marketing page is coming next.
        </p>
        <div className={styles.actions}>
          <Link href="/demo/" className={styles.primary}>
            Open Live Demo
          </Link>
          <Link href="/pricing/" className={styles.secondary}>
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
