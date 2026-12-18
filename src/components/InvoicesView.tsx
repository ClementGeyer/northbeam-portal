"use client";

import { useCallback, useState } from "react";
import { usePortal, type InvoiceFilter } from "@/context/PortalContext";
import { formatCurrency, formatDate, type Invoice, type InvoiceStatus } from "@/data/portalData";
import { CloseIcon, SearchIcon } from "./portal/PortalIcons";
import { useDialog } from "./portal/useDialog";
import styles from "./PortalViews.module.css";

type SortKey = "due" | "amount-desc" | "amount-asc";

const filters: InvoiceFilter[] = ["All", "Paid", "Pending", "Overdue"];

const statusTone: Record<InvoiceStatus, string> = {
  Paid: styles.status_green,
  Pending: styles.status_amber,
  Overdue: styles.status_red,
};

const unitLabel: Record<Invoice["lineItems"][number]["unit"], string> = {
  hours: "h",
  days: "days",
  fixed: "fixed",
  licence: "licence",
};

function InvoiceDrawer({ invoice, onClose }: { invoice: Invoice; onClose: () => void }) {
  const { markInvoicePaid } = usePortal();
  const dialogRef = useDialog<HTMLDivElement>(true, onClose);
  const titleId = "invoice-drawer-title";
  const isPaid = invoice.status === "Paid";

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <header className={styles.dialogHeader}>
          <div>
            <p className={styles.dialogEyebrow}>{invoice.number}</p>
            <h2 className={styles.dialogTitle} id={titleId}>
              {invoice.title}
            </h2>
          </div>
          <button type="button" className={styles.iconButton} onClick={onClose} aria-label="Close invoice details">
            <CloseIcon />
          </button>
        </header>

        <div className={styles.dialogBody}>
          <div className={styles.approvalHead}>
            <span className={`${styles.status} ${statusTone[invoice.status]}`}>{invoice.status}</span>
          </div>

          <dl className={styles.metaList}>
            <div>
              <dt>Issued</dt>
              <dd className={styles.mono}>{formatDate(invoice.issuedOn)}</dd>
            </div>
            <div>
              <dt>Due date</dt>
              <dd className={styles.mono}>{formatDate(invoice.dueDate)}</dd>
            </div>
            <div>
              <dt>{isPaid ? "Paid on" : "Amount due"}</dt>
              <dd className={styles.mono}>
                {isPaid ? (invoice.paidOn ? formatDate(invoice.paidOn) : "—") : formatCurrency(invoice.total)}
              </dd>
            </div>
          </dl>

          <div className={styles.parties}>
            {[
              { label: "From", party: invoice.from },
              { label: "Bill to", party: invoice.billTo },
            ].map(({ label, party }) => (
              <div key={label} className={styles.party}>
                <p className={styles.partyLabel}>{label}</p>
                <p className={styles.partyName}>{party.name}</p>
                <p>Attn: {party.attention}</p>
                {party.addressLines.map((lineText) => (
                  <p key={lineText}>{lineText}</p>
                ))}
                <p className={styles.mono}>VAT {party.vatId}</p>
              </div>
            ))}
          </div>

          <table className={styles.lineTable}>
            <caption className="visually-hidden">Line items for {invoice.number}</caption>
            <thead>
              <tr>
                <th scope="col">Description</th>
                <th scope="col" className={styles.alignRight}>
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems.map((item) => (
                <tr key={item.description}>
                  <td>
                    {item.description}
                    <span className={`${styles.lineSub} ${styles.mono}`}>
                      {item.quantity} {unitLabel[item.unit]} × {formatCurrency(item.unitPrice)}
                    </span>
                  </td>
                  <td className={`${styles.alignRight} ${styles.mono}`}>{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className={`${styles.totals} ${styles.mono}`}>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatCurrency(invoice.subtotal)}</dd>
            </div>
            <div>
              <dt>VAT {Math.round(invoice.taxRate * 100)}%</dt>
              <dd>{formatCurrency(invoice.tax)}</dd>
            </div>
            <div className={styles.totalRow}>
              <dt>Total</dt>
              <dd>{formatCurrency(invoice.total)}</dd>
            </div>
          </dl>
        </div>

        <footer className={styles.dialogFooter}>
          <span className={styles.footerNote}>
            {isPaid ? "This invoice is settled." : "Simulated payment — no money moves in demo mode."}
          </span>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonSuccess}`}
            onClick={() => markInvoicePaid(invoice.id)}
            disabled={isPaid}
          >
            {isPaid ? "Paid" : "Mark as Paid (Demo)"}
          </button>
        </footer>
      </div>
    </>
  );
}

export default function InvoicesView() {
  const { invoices, invoiceFilter, setInvoiceFilter, selectedInvoiceId: selectedId, setSelectedInvoice } = usePortal();
  const [sort, setSort] = useState<SortKey>("due");
  const [query, setQuery] = useState("");
  const closeDrawer = useCallback(() => setSelectedInvoice(null), [setSelectedInvoice]);

  const sumFor = (status?: InvoiceStatus) =>
    invoices.filter((i) => !status || i.status === status).reduce((sum, i) => sum + i.total, 0);
  const countFor = (status: InvoiceStatus) => invoices.filter((i) => i.status === status).length;

  const kpis = [
    { label: "Total Billed", value: sumFor(), meta: `${invoices.length} invoices`, tone: "" },
    { label: "Paid", value: sumFor("Paid"), meta: `${countFor("Paid")} invoices`, tone: styles.kpi_green },
    { label: "Pending", value: sumFor("Pending"), meta: `${countFor("Pending")} invoices`, tone: styles.kpi_amber },
    { label: "Overdue", value: sumFor("Overdue"), meta: `${countFor("Overdue")} invoices`, tone: styles.kpi_red },
  ];

  const needle = query.trim().toLowerCase();
  const visible = invoices
    .filter((i) => invoiceFilter === "All" || i.status === invoiceFilter)
    .filter((i) => !needle || i.number.toLowerCase().includes(needle) || i.title.toLowerCase().includes(needle))
    .sort((a, b) => {
      if (sort === "amount-desc") return b.total - a.total;
      if (sort === "amount-asc") return a.total - b.total;
      return a.dueDate.localeCompare(b.dueDate);
    });

  const selected = selectedId ? invoices.find((i) => i.id === selectedId) : undefined;

  return (
    <div className={styles.view}>
      <section className={styles.kpis} aria-label="Invoice summary">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`${styles.kpi} ${kpi.tone}`}>
            <span className={styles.kpiLabel}>{kpi.label}</span>
            <span className={styles.kpiValue}>{formatCurrency(kpi.value)}</span>
            <span className={styles.kpiMeta}>{kpi.meta}</span>
          </div>
        ))}
      </section>

      <div className={styles.toolbar}>
        <div className={styles.pills} role="group" aria-label="Filter invoices by status">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={styles.pill}
              aria-pressed={invoiceFilter === f}
              onClick={() => setInvoiceFilter(f)}
            >
              {f}
              <span className={styles.pillCount}>{f === "All" ? invoices.length : countFor(f)}</span>
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <label className="visually-hidden" htmlFor="invoice-sort">
            Sort invoices
          </label>
          <select
            id="invoice-sort"
            className={styles.select}
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
          >
            <option value="due">Due Date</option>
            <option value="amount-desc">Amount: High → Low</option>
            <option value="amount-asc">Amount: Low → High</option>
          </select>
          <div className={styles.search}>
            <SearchIcon className={styles.searchIcon} size={15} />
            <label className="visually-hidden" htmlFor="invoice-search">
              Search invoices
            </label>
            <input
              id="invoice-search"
              className={styles.input}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search invoice # or description"
              autoComplete="off"
            />
          </div>
        </div>
      </div>

      <p className={styles.resultCount} aria-live="polite">
        Showing {visible.length} of {invoices.length} invoices
      </p>

      {visible.length ? (
        <div className={`${styles.card} ${styles.tableWrap}`}>
          <table className={styles.table}>
            <caption className="visually-hidden">Invoices — select an invoice number to view details</caption>
            <thead>
              <tr>
                <th scope="col">Invoice</th>
                <th scope="col">Description</th>
                <th scope="col">Issued</th>
                <th scope="col">Due</th>
                <th scope="col" className={styles.alignRight}>
                  Amount
                </th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((invoice) => (
                <tr key={invoice.id} className={styles.row} onClick={() => setSelectedInvoice(invoice.id)}>
                  <td data-col="number">
                    <button
                      type="button"
                      className={styles.rowButton}
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedInvoice(invoice.id);
                      }}
                      aria-haspopup="dialog"
                    >
                      {invoice.number}
                    </button>
                  </td>
                  <td data-col="title" className={styles.invoiceTitle}>
                    {invoice.title}
                  </td>
                  <td data-col="issued" className={`${styles.cellMuted} ${styles.mono}`}>
                    {formatDate(invoice.issuedOn)}
                  </td>
                  <td data-col="due" className={`${styles.cellMuted} ${styles.mono}`}>
                    <span className={styles.cellLabel}>Due </span>
                    {formatDate(invoice.dueDate)}
                  </td>
                  <td data-col="amount" className={`${styles.alignRight} ${styles.mono}`}>
                    {formatCurrency(invoice.total)}
                  </td>
                  <td data-col="status">
                    <span className={`${styles.status} ${statusTone[invoice.status]}`}>{invoice.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={styles.empty}>No invoices match your filters.</p>
      )}

      {selected ? <InvoiceDrawer invoice={selected} onClose={closeDrawer} /> : null}
    </div>
  );
}
