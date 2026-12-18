import type { ReactNode } from "react";
import styles from "./HomeSections.module.css";

interface Module {
  step: string;
  title: string;
  body: string;
  outcome: string;
  icon: ReactNode;
}

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

const modules: Module[] = [
  {
    step: "01",
    title: "Live Project Timelines",
    body: "Keep clients aligned on phase progress without weekly status emails.",
    outcome: "Phases, owners and due dates update the moment your team ships.",
    icon: (
      <svg {...iconProps}>
        <path d="M4 6h10M4 12h16M4 18h7" />
        <circle cx="17" cy="6" r="2" />
        <circle cx="14" cy="18" r="2" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "One-Click Deliverable Sign-Off",
    body: "Versioned design previews with threaded feedback and clear approval history.",
    outcome: "Every approval is timestamped against the exact version reviewed.",
    icon: (
      <svg {...iconProps}>
        <rect x="3.5" y="4" width="17" height="13" rx="2" />
        <path d="m8.5 10.5 2.5 2.5 4.5-5M8 20.5h8" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Transparent Billing & Invoices",
    body: "Real-time paid, pending, and overdue visibility in one ledger.",
    outcome: "Clients see what is due, and you see what is late, without chasing.",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3.5h12v17l-3-1.75-3 1.75-3-1.75-3 1.75v-17Z" />
        <path d="M9 8.5h6M9 12h6M9 15.5h3" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Structured File Vault",
    body: "Contracts, specs, and final brand assets organized by version and category.",
    outcome: "No more hunting through shared drives for the signed SOW.",
    icon: (
      <svg {...iconProps}>
        <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10Z" />
        <path d="M8 13.5h8" />
      </svg>
    ),
  },
];

export default function WorkflowBreakdown() {
  return (
    <section id="workflow" className={styles.workflow} aria-labelledby="workflow-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.kicker}>How Northbeam works</span>
          <h2 id="workflow-title" className={styles.sectionTitle}>
            Four modules that replace the status meeting.
          </h2>
          <p className={styles.sectionLead}>
            Each engagement gets one shared workspace. Your team updates it as work happens; clients check in
            whenever they need to.
          </p>
        </div>
        <ol className={styles.moduleGrid}>
          {modules.map((m) => (
            <li key={m.step} className={styles.moduleCard}>
              <div className={styles.moduleTop}>
                <span className={styles.moduleIcon}>{m.icon}</span>
                <span className={styles.moduleStep} aria-hidden="true">
                  {m.step}
                </span>
              </div>
              <h3 className={styles.moduleTitle}>{m.title}</h3>
              <p className={styles.moduleBody}>{m.body}</p>
              <p className={styles.moduleOutcome}>{m.outcome}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
