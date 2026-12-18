import type { Metadata } from "next";
import Link from "next/link";
import styles from "./placeholder.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>404</span>
        <h1 className={styles.title}>We couldn’t find that page.</h1>
        <p className={styles.lead}>
          The link may be outdated, or the page may have moved. Head back home or jump straight into the live demo.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Back to home
          </Link>
          <Link href="/demo/" className={styles.secondary}>
            Open Live Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
