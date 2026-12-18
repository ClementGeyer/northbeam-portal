import type { Metadata } from "next";
import Link from "next/link";
import { engagement } from "@/data/portalData";
import styles from "../placeholder.module.css";

export const metadata: Metadata = {
  title: "Live Demo",
  description: `Explore a live Northbeam client portal for ${engagement.name}.`,
  openGraph: { title: "Live Demo — Northbeam", url: "/demo/" },
};

export default function DemoPage() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>Live demo</span>
        <h1 className={styles.title}>{engagement.name}</h1>
        <p className={styles.lead}>
          {engagement.agency} × {engagement.clientContact.name} · {engagement.status}
        </p>
        <p className={styles.meta}>Interactive portal workspace coming in the next iteration.</p>
        <div className={styles.actions}>
          <Link href="/pricing/" className={styles.secondary}>
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
