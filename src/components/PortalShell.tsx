"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactElement } from "react";
import { portalTabs, usePortal, type PortalTab } from "@/context/PortalContext";
import { engagement, phases } from "@/data/portalData";
import ApprovalsView from "./ApprovalsView";
import CommandPalette from "./CommandPalette";
import FilesView from "./FilesView";
import InvoicesView from "./InvoicesView";
import TimelineView from "./TimelineView";
import {
  ApprovalsIcon,
  ArrowLeftIcon,
  CloseIcon,
  FilesIcon,
  InvoicesIcon,
  SearchIcon,
  TimelineIcon,
} from "./portal/PortalIcons";
import styles from "./PortalShell.module.css";

const tabIcons: Record<PortalTab, (props: { size?: number }) => ReactElement> = {
  timeline: TimelineIcon,
  approvals: ApprovalsIcon,
  invoices: InvoicesIcon,
  files: FilesIcon,
};

const viewTitles: Record<PortalTab, { title: string; subtitle: string }> = {
  timeline: { title: "Project Timeline", subtitle: "Milestones and progress across all four phases" },
  approvals: { title: "Deliverable Approvals", subtitle: "Review, approve and discuss submitted work" },
  invoices: { title: "Invoices", subtitle: "Billing history, balances and payment status" },
  files: { title: "Files", subtitle: "Shared designs, contracts, brand assets and specs" },
};

const currentPhase = phases.find((p) => p.id === engagement.currentPhase);

const tabId = (tab: PortalTab) => `portal-tab-${tab}`;
const panelId = (tab: PortalTab) => `portal-panel-${tab}`;

export default function PortalShell() {
  const portal = usePortal();
  const { activeTab, setActiveTab, deliverables, invoices, milestones, toast, dismissToast } = portal;
  const tabRefs = useRef<Partial<Record<PortalTab, HTMLButtonElement | null>>>({});
  const [paletteOpen, setPaletteOpen] = useState(false);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  // Global Cmd+K / Ctrl+K shortcut while the demo workspace is mounted.
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) {
        return;
      }
      event.preventDefault();
      setPaletteOpen((open) => {
        if (open) return false;
        // Don't stack the palette on top of another open dialog (drawer, preview…).
        return !document.querySelector('[role="dialog"][aria-modal="true"]');
      });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const pendingApprovals = deliverables.filter((d) => d.status === "Pending Review").length;
  const overdueInvoices = invoices.filter((i) => i.status === "Overdue").length;
  const openMilestones = milestones.filter((m) => !m.completed).length;

  const badges: Record<PortalTab, { value: number; tone: "neutral" | "accent" | "danger"; label: string } | null> = {
    timeline: openMilestones
      ? { value: openMilestones, tone: "neutral", label: `${openMilestones} open milestones` }
      : null,
    approvals: pendingApprovals
      ? { value: pendingApprovals, tone: "accent", label: `${pendingApprovals} pending review` }
      : null,
    invoices: overdueInvoices
      ? { value: overdueInvoices, tone: "danger", label: `${overdueInvoices} overdue` }
      : null,
    files: null,
  };

  const selectTab = (tab: PortalTab, focus = false) => {
    setActiveTab(tab);
    if (focus) tabRefs.current[tab]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = portalTabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    selectTab(portalTabs[next].id, true);
  };

  const openSearch = () => setPaletteOpen(true);

  const view = viewTitles[activeTab];

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="Workspace">
        <div className={styles.workspace}>
          <span className={styles.workspaceMark} aria-hidden="true">
            AM
          </span>
          <div className={styles.workspaceText}>
            <p className={styles.workspaceName}>{engagement.client}</p>
            <p className={styles.workspaceProject}>Brand &amp; Web Relaunch</p>
          </div>
        </div>

        <div className={styles.tablist} role="tablist" aria-label="Portal sections" aria-orientation="vertical">
          {portalTabs.map((tab, index) => {
            const Icon = tabIcons[tab.id];
            const selected = tab.id === activeTab;
            const badge = badges[tab.id];
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                id={tabId(tab.id)}
                aria-selected={selected}
                aria-controls={panelId(tab.id)}
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <Icon size={18} />
                <span className={styles.tabLabel}>{tab.label}</span>
                {badge ? (
                  <span className={`${styles.badge} ${styles[`badge_${badge.tone}`]}`}>
                    <span aria-hidden="true">{badge.value}</span>
                    <span className="visually-hidden">, {badge.label}</span>
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <Link href="/" className={styles.backLink}>
          <ArrowLeftIcon size={14} />
          Back to Northbeam
        </Link>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <div className={styles.titleBlock}>
            <h1 className={styles.viewTitle}>{view.title}</h1>
            <p className={styles.viewSubtitle}>{view.subtitle}</p>
          </div>
          <div className={styles.topbarMeta}>
            <span className={styles.phasePill}>
              <span className={styles.phaseDot} aria-hidden="true" />
              Phase {currentPhase?.index ?? 3} · Active
            </span>
            <button
              type="button"
              className={styles.searchTrigger}
              onClick={openSearch}
              aria-label="Search / Jump (⌘K)"
              aria-keyshortcuts="Meta+K Control+K"
              aria-haspopup="dialog"
              aria-expanded={paletteOpen}
            >
              <SearchIcon size={15} />
              <span className={styles.searchLabel}>Search / Jump</span>
              <kbd className={styles.kbd}>⌘K</kbd>
            </button>
            <span className={styles.demoPill} title="Changes are simulated and reset on reload">
              Demo Mode
            </span>
          </div>
        </header>

        {portalTabs.map((tab) => (
          <section
            key={tab.id}
            id={panelId(tab.id)}
            role="tabpanel"
            aria-labelledby={tabId(tab.id)}
            hidden={tab.id !== activeTab}
            className={styles.panel}
            tabIndex={-1}
          >
            {tab.id === activeTab ? (
              <>
                {tab.id === "timeline" && <TimelineView />}
                {tab.id === "approvals" && <ApprovalsView />}
                {tab.id === "invoices" && <InvoicesView />}
                {tab.id === "files" && <FilesView />}
              </>
            ) : null}
          </section>
        ))}
      </div>

      {paletteOpen ? <CommandPalette onClose={closePalette} /> : null}

      <div className={styles.toastRegion} role="status" aria-live="polite" aria-atomic="true">
        {toast ? (
          <div key={toast.id} className={`${styles.toast} ${styles[`toast_${toast.tone}`]}`}>
            <span className={styles.toastDot} aria-hidden="true" />
            <span className={styles.toastMessage}>{toast.message}</span>
            <button type="button" className={styles.toastClose} onClick={dismissToast} aria-label="Dismiss notification">
              <CloseIcon size={14} />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
