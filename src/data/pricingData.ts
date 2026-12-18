/**
 * Fictional pricing for the Northbeam showcase. Prices in EUR, excl. VAT.
 */

export type BillingCycle = "monthly" | "annual";

export type PlanId = "studio" | "agency" | "scale";

export interface PricingTier {
  id: PlanId;
  name: string;
  tagline: string;
  /** Monthly price when billed monthly (EUR). */
  monthlyPrice: number;
  includedSeats: number;
  includedPortals: number;
  overage: {
    /** EUR per additional seat per month. */
    perSeat: number;
    /** EUR per additional active client portal per month. */
    perPortal: number;
  };
  /** Plain-English allowances shown on the tier card. */
  allowances: {
    customDomain: boolean;
    whiteLabel: boolean;
    approvalHistory: string;
    invoiceLedger: string;
  };
  features: string[];
  highlighted: boolean;
  cta: { label: string; href: string };
}

/** Annual billing discount (20% off). */
export const ANNUAL_DISCOUNT = 0.2;

export const pricingTiers: PricingTier[] = [
  {
    id: "studio",
    name: "Studio",
    tagline: "For independent designers and small studios running a handful of engagements.",
    monthlyPrice: 39,
    includedSeats: 2,
    includedPortals: 3,
    overage: { perSeat: 12, perPortal: 9 },
    allowances: {
      customDomain: false,
      whiteLabel: false,
      approvalHistory: "90-day approval history",
      invoiceLedger: "Invoice ledger",
    },
    features: [
      "Branded client portals",
      "Milestone timelines",
      "Deliverable approvals with threaded comments",
      "Invoice tracking",
      "5 GB file storage",
    ],
    highlighted: false,
    cta: { label: "Start with Studio", href: "/demo/" },
  },
  {
    id: "agency",
    name: "Agency",
    tagline: "For growing agencies that need approvals, billing and files in one place.",
    monthlyPrice: 99,
    includedSeats: 8,
    includedPortals: 15,
    overage: { perSeat: 10, perPortal: 6 },
    allowances: {
      customDomain: true,
      whiteLabel: true,
      approvalHistory: "Unlimited approval history",
      invoiceLedger: "Invoice ledger + overdue reminders",
    },
    features: [
      "Everything in Studio",
      "Custom domain & white-label portals",
      "Version history on deliverables",
      "Overdue invoice reminders",
      "100 GB file storage",
      "Priority email support",
    ],
    highlighted: true,
    cta: { label: "Start with Agency", href: "/demo/" },
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "For multi-team agencies with many concurrent clients and compliance needs.",
    monthlyPrice: 219,
    includedSeats: 25,
    includedPortals: 60,
    overage: { perSeat: 8, perPortal: 4 },
    allowances: {
      customDomain: true,
      whiteLabel: true,
      approvalHistory: "Unlimited history + audit log",
      invoiceLedger: "Invoice ledger + CSV/API export",
    },
    features: [
      "Everything in Agency",
      "SSO (SAML) & SCIM provisioning",
      "Audit log & data residency (EU)",
      "Advanced roles & permissions",
      "1 TB file storage",
      "Dedicated success manager",
    ],
    highlighted: false,
    cta: { label: "Talk to sales", href: "/demo/" },
  },
];

/** Effective per-month price for a tier given the billing cycle. */
export function getMonthlyEquivalent(tier: PricingTier, cycle: BillingCycle): number {
  return cycle === "annual" ? Math.round(tier.monthlyPrice * (1 - ANNUAL_DISCOUNT) * 100) / 100 : tier.monthlyPrice;
}

/** Total charged per billing period (one month, or twelve months up-front). */
export function getBilledAmount(tier: PricingTier, cycle: BillingCycle): number {
  return cycle === "annual"
    ? Math.round(getMonthlyEquivalent(tier, cycle) * 12 * 100) / 100
    : tier.monthlyPrice;
}

/** Estimated monthly cost including seat and portal overage. */
export function estimateMonthlyCost(
  tier: PricingTier,
  cycle: BillingCycle,
  seats: number,
  portals: number,
): number {
  const extraSeats = Math.max(0, seats - tier.includedSeats);
  const extraPortals = Math.max(0, portals - tier.includedPortals);
  const overage = extraSeats * tier.overage.perSeat + extraPortals * tier.overage.perPortal;
  return Math.round((getMonthlyEquivalent(tier, cycle) + overage) * 100) / 100;
}

/** Limits for the seat & active-client calculator. */
export const calculatorLimits = {
  seats: { min: 1, max: 25, default: 4 },
  portals: { min: 1, max: 60, default: 12 },
} as const;

export interface CostBreakdown {
  tier: PricingTier;
  /** Base plan price per month for the selected billing cycle. */
  base: number;
  extraSeats: number;
  extraPortals: number;
  seatOverage: number;
  portalOverage: number;
  /** Total per month. */
  total: number;
}

/** Itemised monthly cost of a tier for a given team size and client count. */
export function getCostBreakdown(
  tier: PricingTier,
  cycle: BillingCycle,
  seats: number,
  portals: number,
): CostBreakdown {
  const extraSeats = Math.max(0, seats - tier.includedSeats);
  const extraPortals = Math.max(0, portals - tier.includedPortals);
  return {
    tier,
    base: getMonthlyEquivalent(tier, cycle),
    extraSeats,
    extraPortals,
    seatOverage: extraSeats * tier.overage.perSeat,
    portalOverage: extraPortals * tier.overage.perPortal,
    total: estimateMonthlyCost(tier, cycle, seats, portals),
  };
}

/**
 * Recommends the cheapest tier for the given usage. On a tie, the higher
 * tier wins since it includes more headroom and features at the same price.
 */
export function recommendTier(cycle: BillingCycle, seats: number, portals: number): CostBreakdown {
  return pricingTiers
    .map((tier) => getCostBreakdown(tier, cycle, seats, portals))
    .reduce((best, current) => (current.total <= best.total ? current : best));
}
