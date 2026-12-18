import type { Metadata } from "next";
import Link from "next/link";
import { pricingTiers } from "@/data/pricingData";
import styles from "../placeholder.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple per-workspace pricing for studios, agencies and scaling teams. Save 20% with annual billing.",
  openGraph: { title: "Pricing — Northbeam", url: "/pricing/" },
};

export default function PricingPage() {
  const from = Math.min(...pricingTiers.map((t) => t.monthlyPrice));
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>Pricing</span>
        <h1 className={styles.title}>Plans that grow with your client roster.</h1>
        <p className={styles.lead}>
          {pricingTiers.map((t) => t.name).join(", ")} — from €{from}/mo, with 20% off on annual billing.
        </p>
        <p className={styles.meta}>Full plan comparison coming in the next iteration.</p>
        <div className={styles.actions}>
          <Link href="/demo/" className={styles.primary}>
            Open Live Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
