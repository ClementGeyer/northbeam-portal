"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  deliverables,
  engagement,
  files,
  formatCurrency,
  formatDate,
  getMilestoneStatus,
  invoices,
  milestones,
  type FileIconType,
  type InvoiceStatus,
  type MilestoneStatus,
} from "@/data/portalData";
import styles from "./HeroPreview.module.css";

/* ------------------------------------------------------------------ */
/* Preview snapshot data (derived from the shared fictional dataset)   */
/* ------------------------------------------------------------------ */

type PreviewTab = "timeline" | "approvals" | "invoices" | "files";

const previewTabs: { id: PreviewTab; label: string }[] = [
  { id: "timeline", label: "Timeline" },
  { id: "approvals", label: "Approvals" },
  { id: "invoices", label: "Invoices" },
  { id: "files", label: "Files" },
];

/** Effort-weighted engagement progress shown in the hero snapshot. */
const ENGAGEMENT_PROGRESS = 71;

/** Five milestones around the current phase keep the list compact. */
const previewMilestones = milestones.slice(2).map((m) => ({
  ...m,
  status: getMilestoneStatus(milestones, m.id),
}));

const milestoneStatusLabel: Record<MilestoneStatus, string> = {
  completed: "Done",
  active: "In progress",
  upcoming: "Upcoming",
};

const featuredDeliverable = deliverables[0];

const invoiceStatusLabel: Record<InvoiceStatus, string> = {
  Paid: "Paid",
  Pending: "Pending",
  Overdue: "Overdue",
};

const invoiceSummary = (["Paid", "Pending", "Overdue"] as const).map((status) => {
  const matching = invoices.filter((i) => i.status === status);
  return {
    status,
    label: invoiceStatusLabel[status],
    count: matching.length,
    total: matching.reduce((sum, i) => sum + i.total, 0),
  };
});

const recentInvoices = [...invoices].sort((a, b) => b.issuedOn.localeCompare(a.issuedOn)).slice(0, 3);

const recentFiles = [...files].sort((a, b) => b.updatedOn.localeCompare(a.updatedOn)).slice(0, 4);

const portalHost = "portal.ateliermoreau.example";

/* ------------------------------------------------------------------ */
/* Small presentational pieces                                         */
/* ------------------------------------------------------------------ */

const fileIconColor: Record<FileIconType, string> = {
  figma: "#7C3AED",
  pdf: "#DC2626",
  archive: "#B45309",
  doc: "#2563EB",
  sheet: "#15803D",
  image: "#0891B2",
  code: "#475569",
};

const fileIconLabel: Record<FileIconType, string> = {
  figma: "FIG",
  pdf: "PDF",
  archive: "ZIP",
  doc: "DOC",
  sheet: "XLS",
  image: "IMG",
  code: "JSON",
};

function FileIcon({ type }: { type: FileIconType }) {
  const color = fileIconColor[type];
  const label = fileIconLabel[type];
  return (
    <svg className={styles.fileIcon} width="28" height="32" viewBox="0 0 28 32" aria-hidden="true" focusable="false">
      <path d="M4 1.5h13.5L25.5 9.5V29a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 29V3A1.5 1.5 0 0 1 4 1.5Z" fill="#FFFFFF" stroke="#CBD5E1" />
      <path d="M17.5 1.5V8a1.5 1.5 0 0 0 1.5 1.5h6.5" fill="none" stroke="#CBD5E1" />
      <rect x="0.5" y="16" width={label.length > 3 ? 22 : 18} height="10" rx="2" fill={color} />
      <text
        x={label.length > 3 ? 11.5 : 9.5}
        y="23.4"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="700"
        fill="#FFFFFF"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Tab panels                                                          */
/* ------------------------------------------------------------------ */

function TimelinePanel() {
  return (
    <div className={styles.panelStack}>
      <div className={styles.progressBlock}>
        <div className={styles.progressMeta}>
          <span className={styles.panelLabel}>{engagement.status}</span>
          <span className={styles.progressValue}>{ENGAGEMENT_PROGRESS}% complete</span>
        </div>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Engagement progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={ENGAGEMENT_PROGRESS}
        >
          <span className={styles.progressFill} style={{ width: `${ENGAGEMENT_PROGRESS}%` }} />
        </div>
      </div>
      <ul className={styles.milestoneList}>
        {previewMilestones.map((m) => (
          <li key={m.id} className={styles.milestoneRow}>
            <span className={styles.milestoneDot} data-status={m.status} aria-hidden="true" />
            <span className={styles.milestoneTitle}>{m.title}</span>
            <time className={styles.milestoneDate} dateTime={m.dueDate}>
              {formatDate(m.dueDate)}
            </time>
            <span className={styles.pill} data-tone={m.status === "completed" ? "green" : m.status === "active" ? "cobalt" : "slate"}>
              {milestoneStatusLabel[m.status]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ApprovalsPanel() {
  const [approved, setApproved] = useState(false);
  const d = featuredDeliverable;
  const latestComment = d.comments[d.comments.length - 1];

  return (
    <div className={styles.approvalCard}>
      <div className={styles.approvalThumb} aria-hidden="true">
        <svg viewBox="0 0 160 100" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" focusable="false">
          <rect x="0.5" y="0.5" width="159" height="99" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="10" y="10" width="140" height="8" rx="2" fill="#E2E8F0" />
          <rect x="10" y="24" width="140" height="34" rx="3" fill="#DBEAFE" />
          <rect x="18" y="34" width="62" height="6" rx="2" fill="#2563EB" opacity="0.7" />
          <rect x="18" y="44" width="40" height="4" rx="2" fill="#93C5FD" />
          <rect x="10" y="64" width="44" height="26" rx="3" fill="#E2E8F0" />
          <rect x="58" y="64" width="44" height="26" rx="3" fill="#E2E8F0" />
          <rect x="106" y="64" width="44" height="26" rx="3" fill="#E2E8F0" />
        </svg>
      </div>
      <div className={styles.approvalBody}>
        <div className={styles.approvalHead}>
          <span className={styles.versionBadge}>{d.version}</span>
          <span className={styles.pill} data-tone={approved ? "green" : "amber"} aria-live="polite">
            {approved ? "Approved" : d.status}
          </span>
        </div>
        <h3 className={styles.approvalTitle}>{d.title}</h3>
        <p className={styles.approvalMeta}>
          Submitted by {d.submittedBy.name} · review by {formatDate(d.reviewDueBy)}
        </p>
        {latestComment ? (
          <p className={styles.approvalComment}>
            <span className={styles.avatar} aria-hidden="true">
              {latestComment.author.initials}
            </span>
            <span>“{latestComment.body}”</span>
          </p>
        ) : null}
        <div className={styles.approvalActions}>
          <button
            type="button"
            className={approved ? styles.approveButtonDone : styles.approveButton}
            aria-pressed={approved}
            onClick={() => setApproved((value) => !value)}
          >
            {approved ? (
              <>
                <CheckIcon /> Approved — undo
              </>
            ) : (
              "Approve"
            )}
          </button>
          <span className={styles.approvalHint}>{approved ? "Logged to approval history" : "Preview only — nothing is sent"}</span>
        </div>
      </div>
    </div>
  );
}

function InvoicesPanel() {
  return (
    <div className={styles.panelStack}>
      <dl className={styles.invoiceSummary}>
        {invoiceSummary.map((s) => (
          <div key={s.status} className={styles.summaryCell} data-status={s.status}>
            <dt className={styles.summaryLabel}>
              {s.label} <span className={styles.summaryCount}>· {s.count}</span>
            </dt>
            <dd className={styles.summaryValue}>{formatCurrency(s.total)}</dd>
          </div>
        ))}
      </dl>
      <table className={styles.invoiceTable}>
        <caption className="visually-hidden">Three most recent invoices</caption>
        <thead>
          <tr>
            <th scope="col">Invoice</th>
            <th scope="col" className={styles.hideNarrow}>
              Due
            </th>
            <th scope="col">Status</th>
            <th scope="col" className={styles.amountCell}>
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {recentInvoices.map((inv) => (
            <tr key={inv.id}>
              <td>
                <span className={styles.invoiceNumber}>{inv.number}</span>
                <span className={styles.invoiceTitle}>{inv.title}</span>
              </td>
              <td className={styles.hideNarrow}>
                <time dateTime={inv.dueDate}>{formatDate(inv.dueDate)}</time>
              </td>
              <td>
                <span
                  className={styles.pill}
                  data-tone={inv.status === "Paid" ? "green" : inv.status === "Overdue" ? "red" : "amber"}
                >
                  {invoiceStatusLabel[inv.status]}
                </span>
              </td>
              <td className={styles.amountCell}>{formatCurrency(inv.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FilesPanel() {
  return (
    <ul className={styles.fileList}>
      {recentFiles.map((file) => (
        <li key={file.id} className={styles.fileRow}>
          <FileIcon type={file.iconType} />
          <span className={styles.fileText}>
            <span className={styles.fileName}>{file.name}</span>
            <span className={styles.fileMeta}>
              {file.category} · {file.updatedBy} · <time dateTime={file.updatedOn}>{formatDate(file.updatedOn)}</time>
            </span>
          </span>
          <span className={styles.versionBadge}>{file.version}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Browser-framed interactive preview                                  */
/* ------------------------------------------------------------------ */

function PortalPreview() {
  const [active, setActive] = useState<PreviewTab>("timeline");
  const baseId = useId();
  const tabRefs = useRef<Record<PreviewTab, HTMLButtonElement | null>>({
    timeline: null,
    approvals: null,
    invoices: null,
    files: null,
  });

  const tabId = (tab: PreviewTab) => `${baseId}-tab-${tab}`;
  const panelId = (tab: PreviewTab) => `${baseId}-panel-${tab}`;

  const focusTab = (tab: PreviewTab) => {
    setActive(tab);
    tabRefs.current[tab]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = previewTabs.findIndex((t) => t.id === active);
    const last = previewTabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    focusTab(previewTabs[next].id);
  };

  return (
    <div className={styles.window}>
      <div className={styles.windowBar}>
        <span className={styles.trafficLights} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className={styles.address}>
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
            <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {portalHost}
        </span>
        <span className={styles.projectBadge}>{engagement.name}</span>
      </div>

      <div className={styles.tabList} role="tablist" aria-label="Portal preview sections" onKeyDown={onKeyDown}>
        {previewTabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={selected}
              aria-controls={panelId(tab.id)}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {previewTabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={panelId(tab.id)}
          aria-labelledby={tabId(tab.id)}
          hidden={tab.id !== active}
          tabIndex={0}
          className={styles.panel}
        >
          {tab.id === "timeline" && <TimelinePanel />}
          {tab.id === "approvals" && <ApprovalsPanel />}
          {tab.id === "invoices" && <InvoicesPanel />}
          {tab.id === "files" && <FilesPanel />}
        </div>
      ))}

      <div className={styles.windowFooter}>
        <span className={styles.footerNote}>Sample data · Atelier Moreau</span>
        <Link href="/demo/" className={styles.footerLink}>
          Open Full Interactive Portal <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero section                                                        */
/* ------------------------------------------------------------------ */

export default function HeroPreview() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Client portal for design &amp; web agencies</span>
          <h1 id="hero-title" className={styles.title}>
            One calm portal for every client deliverable, approval, and invoice.
          </h1>
          <p className={styles.lead}>
            Replace scattered email threads and shared drives with a branded workspace where clients track
            milestones, sign off designs, and pay invoices in minutes.
          </p>
          <div className={styles.actions}>
            <Link href="/demo/" className={styles.primary}>
              Explore Live Demo
            </Link>
            <Link href="/pricing/" className={styles.secondary}>
              Calculate Pricing
            </Link>
          </div>
        </div>
        <div className={styles.previewCol}>
          <PortalPreview />
        </div>
      </div>
    </section>
  );
}
