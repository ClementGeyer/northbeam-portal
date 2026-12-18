import type { Metadata } from "next";
import Link from "next/link";
import PricingCalculator from "@/components/PricingCalculator";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple per-workspace pricing for studios, agencies and scaling teams. Estimate your cost with the seat & active-client calculator and save 20% with annual billing.",
  openGraph: { title: "Pricing — Northbeam", url: "/pricing/" },
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "Do my clients need paid seats?",
    answer:
      "No. Clients join their portal as guests, free and unlimited. You only pay for your own team seats and for portals that are currently active.",
  },
  {
    question: "Can I switch between monthly and annual billing?",
    answer:
      "Yes, at any time. Moving to annual applies the 20% discount from your next billing date; moving back to monthly takes effect when the annual term ends.",
  },
  {
    question: "Can I export my data?",
    answer:
      "Yes. Every plan can export timelines, approval history, invoices and files as CSV and ZIP. Scale also includes API access for automated exports.",
  },
  {
    question: "How does cancellation work?",
    answer:
      "Cancel from your workspace settings in two clicks. You keep access until the end of the paid period, and your data stays exportable for 30 days afterwards.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.eyebrow}>Pricing</span>
          <h1 className={styles.title}>Plans that grow with your client roster.</h1>
          <p className={styles.lead}>
            Pay for your team and the clients you&apos;re actively serving — never for client guests. Drag the
            calculator below and we&apos;ll point you to the plan that costs the least.
          </p>
        </div>
      </section>

      <section className={styles.plans} aria-label="Plans and calculator">
        <div className="container">
          <PricingCalculator />
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="pricing-faq-title">
        <div className={`container ${styles.faqInner}`}>
          <h2 id="pricing-faq-title" className={styles.faqTitle}>
            Pricing questions
          </h2>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  <span>{faq.question}</span>
                  <span className={styles.faqChevron} aria-hidden="true" />
                </summary>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className={styles.faqFooter}>
            Still deciding?{" "}
            <Link href="/demo/" className={styles.faqLink}>
              Explore the live demo workspace
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
