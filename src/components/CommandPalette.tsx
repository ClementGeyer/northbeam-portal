"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactElement } from "react";
import { usePortal, type InvoiceFilter, type PortalTab } from "@/context/PortalContext";
import { deliverables as seedDeliverables, invoices as seedInvoices } from "@/data/portalData";
import {
  ApprovalsIcon,
  CheckIcon,
  FilesIcon,
  InvoicesIcon,
  SearchIcon,
  TimelineIcon,
} from "./portal/PortalIcons";
import { useDialog } from "./portal/useDialog";
import styles from "./CommandPalette.module.css";

type CommandGroup = "Navigate" | "Filter Invoices" | "Quick Actions";

interface Command {
  id: string;
  group: CommandGroup;
  label: string;
  /** Extra words matched by the search, never displayed. */
  keywords: string;
  hint?: string;
  icon: (props: { size?: number }) => ReactElement;
  /** Runs the command and returns the confirmation shown in the toast. */
  run: () => string;
}

const groupOrder: CommandGroup[] = ["Navigate", "Filter Invoices", "Quick Actions"];

const APPROVE_TARGET_ID = "dlv-homepage-v2-4";
const OVERDUE_INVOICE_NUMBER = "INV-2026-041";

const approveTitle =
  seedDeliverables.find((d) => d.id === APPROVE_TARGET_ID)?.title ?? "Homepage & Case Study Layouts v2.4";
const overdueInvoiceId = seedInvoices.find((i) => i.number === OVERDUE_INVOICE_NUMBER)?.id ?? null;

const tabMeta: { tab: PortalTab; label: string; icon: Command["icon"] }[] = [
  { tab: "timeline", label: "Timeline", icon: TimelineIcon },
  { tab: "approvals", label: "Approvals", icon: ApprovalsIcon },
  { tab: "invoices", label: "Invoices", icon: InvoicesIcon },
  { tab: "files", label: "Files", icon: FilesIcon },
];

const invoiceFilters: { filter: InvoiceFilter; label: string }[] = [
  { filter: "Overdue", label: "Show Overdue Invoices" },
  { filter: "Pending", label: "Show Pending Invoices" },
  { filter: "All", label: "Show All Invoices" },
];

export interface CommandPaletteProps {
  onClose: () => void;
}

/**
 * Cmd+K / Ctrl+K command palette for the demo workspace. Mount it only while
 * open — unmounting resets the query and restores focus to the trigger.
 */
export default function CommandPalette({ onClose }: CommandPaletteProps) {
  const portal = usePortal();
  const {
    deliverables,
    setActiveTab,
    setInvoiceFilter,
    setFileFilter,
    setSelectedInvoice,
    approveDeliverable,
    showToast,
  } = portal;

  const dialogRef = useDialog<HTMLDivElement>(true, onClose);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const optionId = (id: string) => `${baseId}-opt-${id}`;

  const commands = useMemo<Command[]>(() => {
    const target = deliverables.find((d) => d.id === APPROVE_TARGET_ID);
    const alreadyApproved = target?.status === "Approved";

    return [
      ...tabMeta.map<Command>(({ tab, label, icon }) => ({
        id: `go-${tab}`,
        group: "Navigate",
        label: `Go to ${label}`,
        keywords: `navigate open tab ${tab}`,
        icon,
        run: () => {
          setActiveTab(tab);
          return `Opened ${label}`;
        },
      })),
      ...invoiceFilters.map<Command>(({ filter, label }) => ({
        id: `invoices-${filter.toLowerCase()}`,
        group: "Filter Invoices",
        label,
        keywords: `invoices billing filter status ${filter}`,
        icon: InvoicesIcon,
        run: () => {
          setActiveTab("invoices");
          setInvoiceFilter(filter);
          return filter === "All" ? "Showing all invoices" : `Showing ${filter.toLowerCase()} invoices`;
        },
      })),
      {
        id: "approve-homepage",
        group: "Quick Actions",
        label: `Approve “${approveTitle}”`,
        keywords: "approve deliverable sign off homepage case study layouts",
        hint: alreadyApproved ? "Already approved" : "Pending review",
        icon: CheckIcon,
        run: () => {
          setActiveTab("approvals");
          if (alreadyApproved) return `“${approveTitle}” is already approved`;
          approveDeliverable(APPROVE_TARGET_ID);
          return `Approved “${approveTitle}”`;
        },
      },
      {
        id: "open-overdue-invoice",
        group: "Quick Actions",
        label: `Open Overdue Invoice (${OVERDUE_INVOICE_NUMBER})`,
        keywords: "invoice overdue open details drawer payment",
        icon: InvoicesIcon,
        run: () => {
          setSelectedInvoice(overdueInvoiceId);
          return `Opened ${OVERDUE_INVOICE_NUMBER}`;
        },
      },
      {
        id: "files-design",
        group: "Quick Actions",
        label: "Filter Files: Design",
        keywords: "files design figma filter assets",
        icon: FilesIcon,
        run: () => {
          setActiveTab("files");
          setFileFilter("Design");
          return "Showing Design files";
        },
      },
    ];
  }, [deliverables, setActiveTab, setInvoiceFilter, setFileFilter, setSelectedInvoice, approveDeliverable]);

  const visible = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = commands.filter((command) => {
      const haystack = `${command.label} ${command.group} ${command.keywords}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
    // Keep a stable group order so keyboard order matches visual order.
    return groupOrder.flatMap((group) => matches.filter((c) => c.group === group));
  }, [commands, query]);

  const safeIndex = visible.length ? Math.min(activeIndex, visible.length - 1) : -1;
  const activeCommand = safeIndex >= 0 ? visible[safeIndex] : undefined;

  // Keep the highlighted option in view while arrowing through the list.
  useEffect(() => {
    if (!activeCommand) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-command="${activeCommand.id}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeCommand]);

  const execute = (command: Command) => {
    const message = command.run();
    onClose();
    showToast(message, "success");
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!visible.length) return;
    const last = visible.length - 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex(safeIndex >= last ? 0 : safeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(safeIndex <= 0 ? last : safeIndex - 1);
    } else if (event.key === "Home" && event.ctrlKey) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && event.ctrlKey) {
      event.preventDefault();
      setActiveIndex(last);
    } else if (event.key === "Enter" && activeCommand) {
      event.preventDefault();
      execute(activeCommand);
    }
  };

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.wrap}>
        <div
          ref={dialogRef}
          className={styles.palette}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          tabIndex={-1}
        >
          <div className={styles.searchRow}>
            <SearchIcon size={16} className={styles.searchIcon} />
            <input
              data-autofocus
              className={styles.input}
              type="text"
              role="combobox"
              aria-label="Search commands"
              aria-expanded="true"
              aria-controls={listboxId}
              aria-autocomplete="list"
              aria-activedescendant={activeCommand ? optionId(activeCommand.id) : undefined}
              placeholder="Type a command or search…"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onInputKeyDown}
            />
            <kbd className={styles.escKey}>Esc</kbd>
          </div>

          <div ref={listRef} id={listboxId} role="listbox" aria-label="Commands" className={styles.list}>
            {groupOrder.map((group) => {
              const items = visible.filter((c) => c.group === group);
              if (!items.length) return null;
              const headingId = `${baseId}-group-${group.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <div key={group} role="group" aria-labelledby={headingId} className={styles.group}>
                  <p id={headingId} className={styles.groupLabel} role="presentation">
                    {group}
                  </p>
                  {items.map((command) => {
                    const index = visible.indexOf(command);
                    const selected = index === safeIndex;
                    const Icon = command.icon;
                    return (
                      <div
                        key={command.id}
                        id={optionId(command.id)}
                        data-command={command.id}
                        role="option"
                        aria-selected={selected}
                        className={styles.option}
                        onMouseMove={() => {
                          if (!selected) setActiveIndex(index);
                        }}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => execute(command)}
                      >
                        <span className={styles.optionIcon}>
                          <Icon size={16} />
                        </span>
                        <span className={styles.optionLabel}>{command.label}</span>
                        {command.hint ? <span className={styles.optionHint}>{command.hint}</span> : null}
                        {selected ? (
                          <kbd className={styles.enterKey} aria-hidden="true">
                            ↵
                          </kbd>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            {!visible.length ? (
              <p className={styles.empty} role="presentation">
                No commands match “{query.trim()}”.
              </p>
            ) : null}
          </div>

          <footer className={styles.footer} aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> to navigate
            </span>
            <span>
              <kbd>↵</kbd> to run
            </span>
            <span>
              <kbd>Esc</kbd> to close
            </span>
          </footer>

          <p className="visually-hidden" aria-live="polite">
            {visible.length} {visible.length === 1 ? "command" : "commands"} available
          </p>
        </div>
      </div>
    </>
  );
}
