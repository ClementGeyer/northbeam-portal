import Link from "next/link";
import LogoMark from "./LogoMark";
import styles from "./Footer.module.css";

interface FooterItem {
  label: string;
  href?: string;
}

const columns: { title: string; items: FooterItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "/#workflow" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Live Demo", href: "/demo/" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Client approvals", href: "/demo/" },
      { label: "Invoice tracking", href: "/demo/" },
      { label: "Plan comparison", href: "/pricing/" },
    ],
  },
  {
    title: "Company",
    items: [{ label: "Built for agencies & studios" }, { label: "EU-hosted by design" }, { label: "Lyon · Paris" }],
  },
  {
    title: "Contact",
    items: [{ label: "hello@northbeam.example", href: "mailto:hello@northbeam.example" }],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand} aria-label="Northbeam home">
            <LogoMark size={24} />
            <span className={styles.wordmark}>Northbeam</span>
          </Link>
          <p className={styles.tagline}>
            The calm client portal for agencies — timelines, approvals, invoices and files in one place.
          </p>
        </div>

        <div className={styles.columns}>
          {columns.map((col) => (
            <div key={col.title} className={styles.column}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul className={styles.list}>
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      item.href.startsWith("mailto:") ? (
                        <a href={item.href} className={styles.link}>
                          {item.label}
                        </a>
                      ) : (
                        <Link href={item.href} className={styles.link}>
                          {item.label}
                        </Link>
                      )
                    ) : (
                      <span className={styles.text}>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>© 2026 Northbeam</p>
          <p className={styles.note}>Concept showcase built with Next.js — fictional brand &amp; sample data.</p>
        </div>
      </div>
    </footer>
  );
}
