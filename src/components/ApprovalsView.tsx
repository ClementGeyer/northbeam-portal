"use client";

import { useState, type FormEvent } from "react";
import { usePortal } from "@/context/PortalContext";
import { formatDate, type Deliverable, type DeliverableStatus } from "@/data/portalData";
import { Schematic } from "./portal/Schematic";
import styles from "./PortalViews.module.css";

type ApprovalFilter = "All" | DeliverableStatus;

const filters: ApprovalFilter[] = ["All", "Pending Review", "Approved", "Changes Requested"];

const statusTone: Record<DeliverableStatus, string> = {
  Approved: styles.status_green,
  "Pending Review": styles.status_amber,
  "Changes Requested": styles.status_red,
};

const timestampFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

const formatTimestamp = (iso: string) => `${timestampFormatter.format(new Date(iso))} UTC`;

function DeliverableCard({ deliverable }: { deliverable: Deliverable }) {
  const { approveDeliverable, requestChanges, addComment } = usePortal();
  const [draft, setDraft] = useState("");
  const titleId = `dlv-${deliverable.id}-title`;
  const inputId = `dlv-${deliverable.id}-comment`;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) return;
    addComment(deliverable.id, draft);
    setDraft("");
  };

  return (
    <article className={`${styles.card} ${styles.approvalCard}`} aria-labelledby={titleId}>
      <div className={styles.thumb}>
        <Schematic kind={deliverable.preview.kind} label={deliverable.preview.alt} />
      </div>
      <div className={styles.approvalBody}>
        <div className={styles.approvalHead}>
          <span className={`${styles.status} ${statusTone[deliverable.status]}`}>{deliverable.status}</span>
          <span className={styles.version}>{deliverable.version}</span>
        </div>
        <div>
          <h2 className={styles.approvalTitle} id={titleId}>
            {deliverable.title}
          </h2>
          <p className={styles.approvalMeta}>
            Submitted{" "}
            <time className={styles.mono} dateTime={deliverable.submittedOn}>
              {formatDate(deliverable.submittedOn)}
            </time>{" "}
            by {deliverable.submittedBy.name} · Review by{" "}
            <time className={styles.mono} dateTime={deliverable.reviewDueBy}>
              {formatDate(deliverable.reviewDueBy)}
            </time>
          </p>
        </div>
        <p className={styles.approvalSummary}>{deliverable.summary}</p>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonSuccess}`}
            onClick={() => approveDeliverable(deliverable.id)}
            disabled={deliverable.status === "Approved"}
          >
            {deliverable.status === "Approved" ? "Approved" : "Approve"}
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonDanger}`}
            onClick={() => requestChanges(deliverable.id)}
            disabled={deliverable.status === "Changes Requested"}
          >
            {deliverable.status === "Changes Requested" ? "Changes requested" : "Request Changes"}
          </button>
        </div>

        <section className={styles.thread} aria-label={`Comments on ${deliverable.title}`}>
          <h3 className={styles.threadTitle}>
            Comments <span className={styles.pillCount}>{deliverable.comments.length}</span>
          </h3>
          <ol className={styles.comments}>
            {deliverable.comments.map((comment) => (
              <li key={comment.id} className={styles.comment}>
                <span
                  className={`${styles.avatar} ${comment.author.side === "agency" ? styles.avatar_agency : ""}`}
                  aria-hidden="true"
                >
                  {comment.author.initials}
                </span>
                <div>
                  <div className={styles.commentHead}>
                    <span className={styles.commentAuthor}>{comment.author.name}</span>
                    <span className={styles.commentSide}>{comment.author.side === "agency" ? "Agency" : "Client"}</span>
                    <time className={`${styles.commentSide} ${styles.mono}`} dateTime={comment.postedAt}>
                      {formatTimestamp(comment.postedAt)}
                    </time>
                  </div>
                  <p className={styles.commentBody}>{comment.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <form className={styles.commentForm} onSubmit={onSubmit}>
            <label htmlFor={inputId} className="visually-hidden">
              Add a comment as Camille Moreau
            </label>
            <input
              id={inputId}
              className={styles.input}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Add a comment…"
              maxLength={500}
              autoComplete="off"
            />
            <button type="submit" className={`${styles.button} ${styles.buttonPrimary}`} disabled={!draft.trim()}>
              Post Comment
            </button>
          </form>
        </section>
      </div>
    </article>
  );
}

export default function ApprovalsView() {
  const { deliverables } = usePortal();
  const [filter, setFilter] = useState<ApprovalFilter>("All");

  const counts = filters.reduce<Record<ApprovalFilter, number>>(
    (acc, f) => {
      acc[f] = f === "All" ? deliverables.length : deliverables.filter((d) => d.status === f).length;
      return acc;
    },
    { All: 0, "Pending Review": 0, Approved: 0, "Changes Requested": 0 },
  );

  const visible = filter === "All" ? deliverables : deliverables.filter((d) => d.status === filter);

  return (
    <div className={styles.view}>
      <div className={styles.toolbar}>
        <div className={styles.pills} role="group" aria-label="Filter deliverables by status">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={styles.pill}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className={styles.pillCount}>{counts[f]}</span>
            </button>
          ))}
        </div>
      </div>

      {visible.length ? (
        <div className={styles.approvalGrid}>
          {visible.map((d) => (
            <DeliverableCard key={d.id} deliverable={d} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>No deliverables are currently “{filter}”.</p>
      )}
    </div>
  );
}
