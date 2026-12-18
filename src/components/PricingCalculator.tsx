"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ANNUAL_DISCOUNT,
  calculatorLimits,
  getBilledAmount,
  getCostBreakdown,
  getMonthlyEquivalent,
  pricingTiers,
  recommendTier,
  type BillingCycle,
  type CostBreakdown,
  type PlanId,
  type PricingTier,
} from "@/data/pricingData";
import styles from "./PricingCalculator.module.css";

const euro = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Formats EUR, always showing cents when the amount isn't whole. */
function formatEuro(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded)
    ? euro.format(rounded)
    : rounded.toLocaleString("en-GB", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

function explainRecommendation(best: CostBreakdown, all: CostBreakdown[], seats: number, portals: number): string {
  const within = best.extraSeats === 0 && best.extraPortals === 0;
  const lead = within
    ? `${best.tier.name} covers ${plural(seats, "seat")} and ${plural(portals, "client portal")} within its limits`
    : `${best.tier.name} is cheapest even with ${formatEuro(best.seatOverage + best.portalOverage)}/mo in overages`;

  const comparisons = all
    .filter((entry) => entry.tier.id !== best.tier.id)
    .map((entry) => {
      const hasOverage = entry.extraSeats > 0 || entry.extraPortals > 0;
      if (entry.total === best.total) return `${entry.tier.name} costs the same but includes less`;
      return `${entry.tier.name} would be ${formatEuro(entry.total)}/mo${hasOverage ? " with overages" : ""}`;
    });

  return `${lead} — ${comparisons.join("; ")}.`;
}

/* ------------------------------------------------------------------ */
/* Billing toggle                                                     */
/* ------------------------------------------------------------------ */

function BillingToggle({ cycle, onChange }: { cycle: BillingCycle; onChange: (cycle: BillingCycle) => void }) {
  const options: { id: BillingCycle; label: ReactNode }[] = [
    { id: "monthly", label: "Monthly" },
    {
      id: "annual",
      label: (
        <>
          Annual <span className={styles.saveTag}>Save {Math.round(ANNUAL_DISCOUNT * 100)}%</span>
        </>
      ),
    },
  ];
  return (
    <div className={styles.toggle} role="group" aria-label="Billing period">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={styles.toggleOption}
          aria-pressed={cycle === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tier card                                                          */
/* ------------------------------------------------------------------ */

interface TierCardProps {
  tier: PricingTier;
  cycle: BillingCycle;
  recommended: boolean;
  trialActive: boolean;
  onStartTrial: () => void;
  onCancelTrial: () => void;
}

function TierCard({ tier, cycle, recommended, trialActive, onStartTrial, onCancelTrial }: TierCardProps) {
  const titleId = useId();
  const confirmRef = useRef<HTMLDivElement>(null);
  const monthly = getMonthlyEquivalent(tier, cycle);

  useEffect(() => {
    if (trialActive) confirmRef.current?.focus();
  }, [trialActive]);

  const allowances: { label: string; included: boolean }[] = [
    { label: `${tier.includedSeats} team seats`, included: true },
    { label: `${tier.includedPortals} active client portals`, included: true },
    { label: "Custom domain", included: tier.allowances.customDomain },
    { label: "White-label branding", included: tier.allowances.whiteLabel },
    { label: tier.allowances.approvalHistory, included: true },
    { label: tier.allowances.invoiceLedger, included: true },
  ];

  return (
    <article
      className={styles.card}
      data-recommended={recommended || undefined}
      aria-labelledby={titleId}
    >
      <div className={styles.cardTags}>
        {tier.highlighted ? <span className={styles.popularTag}>Most Popular</span> : null}
        {recommended ? <span className={styles.recommendedTag}>Recommended for you</span> : null}
      </div>
      <h3 id={titleId} className={styles.cardTitle}>
        {tier.name}
      </h3>
      <p className={styles.cardTagline}>{tier.tagline}</p>

      <div className={styles.priceRow}>
        <span className={styles.price}>{formatEuro(monthly)}</span>
        <span className={styles.priceUnit}>/mo</span>
        {cycle === "annual" ? (
          <s className={styles.priceWas} aria-label={`was ${formatEuro(tier.monthlyPrice)} per month`}>
            {formatEuro(tier.monthlyPrice)}
          </s>
        ) : null}
      </div>
      <p className={styles.billedNote}>
        {cycle === "annual"
          ? `Billed ${formatEuro(getBilledAmount(tier, cycle))} yearly · excl. VAT`
          : "Billed monthly · excl. VAT"}
      </p>

      <ul className={styles.allowances}>
        {allowances.map((item) => (
          <li key={item.label} data-included={item.included}>
            <span className={styles.allowanceMark} aria-hidden="true">
              {item.included ? "✓" : "—"}
            </span>
            <span>
              {item.label}
              {item.included ? null : <span className="visually-hidden"> (not included)</span>}
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.overageNote}>
        Extra seats {formatEuro(tier.overage.perSeat)}/mo · extra portals {formatEuro(tier.overage.perPortal)}/mo
      </p>

      <div className={styles.cardActions}>
        {trialActive ? (
          <div ref={confirmRef} className={styles.trialConfirm} role="status" tabIndex={-1}>
            <p className={styles.trialTitle}>Your 14-day {tier.name} trial is ready.</p>
            <p className={styles.trialText}>Demo only — no card, no account created.</p>
            <div className={styles.trialActions}>
              <Link href="/demo/" className={styles.primaryButton}>
                Open Workspace
              </Link>
              <button type="button" className={styles.textButton} onClick={onCancelTrial}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              className={recommended ? styles.primaryButton : styles.secondaryButton}
              onClick={onStartTrial}
            >
              Start 14-Day Trial (Demo)
            </button>
            <Link href="/demo/" className={styles.ghostButton}>
              Try Live Demo
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Range + stepper control                                            */
/* ------------------------------------------------------------------ */

interface RangeFieldProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  unit: [singular: string, plural: string];
  onChange: (value: number) => void;
}

function RangeField({ label, hint, value, min, max, unit, onChange }: RangeFieldProps) {
  const id = useId();
  const set = (next: number) => onChange(Math.min(max, Math.max(min, next)));
  const fill = ((value - min) / (max - min)) * 100;
  const unitLabel = value === 1 ? unit[0] : unit[1];

  return (
    <div className={styles.field}>
      <div className={styles.fieldHead}>
        <label htmlFor={id} className={styles.fieldLabel}>
          {label}
        </label>
        <div className={styles.stepper} role="group" aria-label={`${label} stepper`}>
          <button
            type="button"
            className={styles.stepButton}
            onClick={() => set(value - 1)}
            disabled={value <= min}
            aria-label={`Remove one ${unit[0]}`}
          >
            −
          </button>
          <output htmlFor={id} className={styles.stepValue} aria-live="off">
            {value}
          </output>
          <button
            type="button"
            className={styles.stepButton}
            onClick={() => set(value + 1)}
            disabled={value >= max}
            aria-label={`Add one ${unit[0]}`}
          >
            +
          </button>
        </div>
      </div>
      <input
        id={id}
        type="range"
        className={styles.range}
        min={min}
        max={max}
        step={1}
        value={value}
        aria-valuetext={`${value} ${unitLabel}`}
        onChange={(event) => set(Number(event.target.value))}
        style={{ "--fill": `${fill}%` } as CSSProperties}
      />
      <div className={styles.rangeScale} aria-hidden="true">
        <span>{min}</span>
        <span>{hint}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */

export default function PricingCalculator() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [seats, setSeats] = useState<number>(calculatorLimits.seats.default);
  const [portals, setPortals] = useState<number>(calculatorLimits.portals.default);
  const [trialPlan, setTrialPlan] = useState<PlanId | null>(null);

  const breakdowns = pricingTiers.map((tier) => getCostBreakdown(tier, cycle, seats, portals));
  const best = recommendTier(cycle, seats, portals);
  const explanation = explainRecommendation(best, breakdowns, seats, portals);

  const monthlyCycleTotal = getCostBreakdown(best.tier, "monthly", seats, portals).total;
  const annualCycleTotal = getCostBreakdown(best.tier, "annual", seats, portals).total;
  const annualSavings = Math.round((monthlyCycleTotal - annualCycleTotal) * 12 * 100) / 100;

  const lineItems = [
    {
      label: `${best.tier.name} base plan`,
      detail: cycle === "annual" ? `billed annually, ${Math.round(ANNUAL_DISCOUNT * 100)}% off` : "billed monthly",
      amount: best.base,
    },
    {
      label: "Extra team seats",
      detail: best.extraSeats
        ? `${best.extraSeats} × ${formatEuro(best.tier.overage.perSeat)}`
        : `${best.tier.includedSeats} included`,
      amount: best.seatOverage,
    },
    {
      label: "Extra client portals",
      detail: best.extraPortals
        ? `${best.extraPortals} × ${formatEuro(best.tier.overage.perPortal)}`
        : `${best.tier.includedPortals} included`,
      amount: best.portalOverage,
    },
  ];

  return (
    <div className={styles.root}>
      <div className={styles.toggleRow}>
        <BillingToggle cycle={cycle} onChange={setCycle} />
        <p className={styles.toggleNote}>Prices in EUR, excl. VAT. Client guests are always free.</p>
      </div>

      <div className={styles.cards}>
        {pricingTiers.map((tier) => (
          <TierCard
            key={tier.id}
            tier={tier}
            cycle={cycle}
            recommended={tier.id === best.tier.id}
            trialActive={trialPlan === tier.id}
            onStartTrial={() => setTrialPlan(tier.id)}
            onCancelTrial={() => setTrialPlan(null)}
          />
        ))}
      </div>

      <section className={styles.calculator} aria-labelledby="calculator-title">
        <div className={styles.calcInputs}>
          <span className={styles.calcEyebrow}>Seat &amp; Active-Client Calculator</span>
          <h2 id="calculator-title" className={styles.calcTitle}>
            Find the plan that fits your roster.
          </h2>
          <p className={styles.calcLead}>
            Seats are your team members. Active client portals are engagements currently open to clients — archived
            portals are free.
          </p>
          <RangeField
            label="Team Seats"
            hint="people on your team"
            value={seats}
            min={calculatorLimits.seats.min}
            max={calculatorLimits.seats.max}
            unit={["seat", "seats"]}
            onChange={setSeats}
          />
          <RangeField
            label="Active Client Portals"
            hint="clients in flight"
            value={portals}
            min={calculatorLimits.portals.min}
            max={calculatorLimits.portals.max}
            unit={["portal", "portals"]}
            onChange={setPortals}
          />
        </div>

        <div className={styles.calcOutput} aria-live="polite">
          <span className={styles.recommendBadge}>{best.tier.name} Plan — Best fit</span>
          <p className={styles.explanation}>{explanation}</p>

          <div className={styles.totalBlock}>
            <span className={styles.totalLabel}>Estimated total</span>
            <p className={styles.total}>
              {formatEuro(best.total)}
              <span className={styles.totalUnit}>/mo</span>
            </p>
            <p className={styles.totalMeta}>≈ {formatEuro(Math.round(best.total * 12 * 100) / 100)} per year</p>
          </div>

          {cycle === "annual" ? (
            <p className={styles.savings}>
              Annual billing saves you <strong>{formatEuro(annualSavings)}/yr</strong> on the {best.tier.name} base
              plan.
            </p>
          ) : (
            <p className={styles.savingsHint}>
              Switch to annual billing to save {formatEuro(annualSavings)}/yr.
            </p>
          )}

          <table className={styles.breakdown}>
            <caption className="visually-hidden">Itemised monthly cost for the {best.tier.name} plan</caption>
            <tbody>
              {lineItems.map((item) => (
                <tr key={item.label}>
                  <th scope="row">
                    {item.label}
                    <span className={styles.breakdownDetail}>{item.detail}</span>
                  </th>
                  <td>{formatEuro(item.amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total per month</th>
                <td>{formatEuro(best.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
