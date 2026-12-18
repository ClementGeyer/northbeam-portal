"use client";

import { usePortal } from "@/context/PortalContext";
import { formatDate, getMilestoneStatus, phases, type MilestoneStatus } from "@/data/portalData";
import { CheckIcon } from "./portal/PortalIcons";
import styles from "./PortalViews.module.css";

const statusMeta: Record<MilestoneStatus, { label: string; tone: string }> = {
  completed: { label: "Completed", tone: styles.status_green },
  active: { label: "In Progress", tone: styles.status_blue },
  upcoming: { label: "Upcoming", tone: styles.status_neutral },
};

export default function TimelineView() {
  const { milestones, toggleMilestone } = usePortal();

  const total = milestones.length;
  const completed = milestones.filter((m) => m.completed).length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const nextMilestone = milestones
    .filter((m) => !m.completed)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  const nextPhase = phases.find((p) => p.id === nextMilestone?.phase);

  return (
    <div className={styles.view}>
      <section className={styles.kpis} aria-label="Timeline summary">
        <div className={styles.kpi}>
          <span className={styles.kpiLabel} id="kpi-progress-label">
            Overall Progress
          </span>
          <span className={styles.kpiValue}>{progress}%</span>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-labelledby="kpi-progress-label"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className={styles.kpi}>
          <span className={styles.kpiLabel}>Completed Milestones</span>
          <span className={styles.kpiValue}>
            {completed} / {total}
          </span>
          <span className={styles.kpiMeta}>{total - completed} remaining</span>
        </div>
        <div className={styles.kpi}>
          <span className={styles.kpiLabel}>Next Milestone Due</span>
          {nextMilestone ? (
            <>
              <span className={`${styles.kpiValue} ${styles.kpiValueText}`}>{nextMilestone.title}</span>
              <span className={`${styles.kpiMeta} ${styles.mono}`}>
                <time dateTime={nextMilestone.dueDate}>{formatDate(nextMilestone.dueDate)}</time>
              </span>
            </>
          ) : (
            <span className={`${styles.kpiValue} ${styles.kpiValueText}`}>All milestones complete</span>
          )}
        </div>
        <div className={styles.kpi}>
          <span className={styles.kpiLabel}>Phase Owner</span>
          <span className={`${styles.kpiValue} ${styles.kpiValueText}`}>
            {nextMilestone?.owner ?? "Inès Dubois"}
          </span>
          <span className={styles.kpiMeta}>
            {nextPhase ? `Phase ${nextPhase.index} · ${nextPhase.label}` : "Engagement complete"}
          </span>
        </div>
      </section>

      {phases.map((phase) => {
        const items = milestones.filter((m) => m.phase === phase.id);
        if (items.length === 0) return null;
        const done = items.filter((m) => m.completed).length;
        const headingId = `phase-${phase.id}`;
        return (
          <section key={phase.id} className={`${styles.card} ${styles.phaseGroup}`} aria-labelledby={headingId}>
            <header className={styles.phaseHeader}>
              <h2 className={styles.phaseTitle} id={headingId}>
                <span className={styles.phaseIndex}>Phase {phase.index} · </span>
                {phase.label}
              </h2>
              <span className={`${styles.phaseCount} ${styles.mono}`}>
                {done}/{items.length} done
              </span>
            </header>
            <ul className={styles.milestoneList}>
              {items.map((m) => {
                const status = statusMeta[getMilestoneStatus(milestones, m.id)];
                const inputId = `milestone-${m.id}`;
                return (
                  <li key={m.id} className={`${styles.milestone} ${m.completed ? styles.milestoneDone : ""}`}>
                    <label className={styles.checkLabel} htmlFor={inputId}>
                      <input
                        id={inputId}
                        type="checkbox"
                        className={styles.checkInput}
                        checked={m.completed}
                        onChange={() => toggleMilestone(m.id)}
                        aria-describedby={`${inputId}-meta`}
                      />
                      <span className={styles.checkBox} aria-hidden="true">
                        <CheckIcon size={14} />
                      </span>
                      <span className="visually-hidden">Mark “{m.title}” as complete</span>
                    </label>
                    <div className={styles.milestoneBody}>
                      <p className={styles.milestoneTitle}>{m.title}</p>
                      <p className={styles.milestoneDesc}>{m.description}</p>
                      <div className={styles.milestoneMeta} id={`${inputId}-meta`}>
                        <span>
                          Due{" "}
                          <time className={styles.mono} dateTime={m.dueDate}>
                            {formatDate(m.dueDate)}
                          </time>
                        </span>
                        <span>Owner: {m.owner}</span>
                        <span className={styles.tag}>{m.deliverable}</span>
                      </div>
                    </div>
                    <div className={styles.milestoneStatus}>
                      <span className={`${styles.status} ${status.tone}`}>{status.label}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
