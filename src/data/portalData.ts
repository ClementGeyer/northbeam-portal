/**
 * Fictional sample data for the Northbeam client portal showcase.
 * Brand, people and figures are invented for demonstration purposes.
 */

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type PhaseId = "discovery" | "visual-system" | "web-build" | "launch-qa";

export interface Phase {
  id: PhaseId;
  index: number;
  label: string;
}

export type MilestoneStatus = "completed" | "active" | "upcoming";

export interface Milestone {
  id: string;
  phase: PhaseId;
  title: string;
  description: string;
  owner: string;
  /** Short label for the deliverable this milestone produces. */
  deliverable: string;
  /** ISO date (YYYY-MM-DD) */
  dueDate: string;
  completed: boolean;
  /** ISO date the milestone was marked complete, when completed. */
  completedOn?: string;
}

export type DeliverableStatus = "Pending Review" | "Approved" | "Changes Requested";

/** Describes which inline SVG wireframe the UI should render for a preview. */
export type WireframeKind = "page-layout" | "token-grid" | "document" | "mobile-nav";

export interface WireframePreview {
  kind: WireframeKind;
  /** Viewbox aspect ratio the wireframe is drawn at (width / height). */
  aspectRatio: number;
  /** Short accessible description of the preview illustration. */
  alt: string;
  /** Number of content blocks / pages / swatches to draw. */
  blocks: number;
}

export interface Author {
  name: string;
  role: string;
  side: "agency" | "client";
  initials: string;
}

export interface Comment {
  id: string;
  author: Author;
  /** ISO datetime */
  postedAt: string;
  body: string;
}

export interface Deliverable {
  id: string;
  title: string;
  phase: PhaseId;
  version: string;
  status: DeliverableStatus;
  submittedBy: Author;
  /** ISO date */
  submittedOn: string;
  /** ISO date */
  reviewDueBy: string;
  summary: string;
  preview: WireframePreview;
  comments: Comment[];
}

export type InvoiceStatus = "Paid" | "Pending" | "Overdue";

export interface LineItem {
  description: string;
  quantity: number;
  unit: "hours" | "days" | "fixed" | "licence";
  unitPrice: number;
  amount: number;
}

export interface BillingParty {
  name: string;
  attention: string;
  addressLines: string[];
  vatId: string;
}

export interface Invoice {
  id: string;
  number: string;
  title: string;
  status: InvoiceStatus;
  /** ISO date */
  issuedOn: string;
  /** ISO date */
  dueDate: string;
  /** ISO date, when paid. */
  paidOn?: string;
  currency: "EUR";
  from: BillingParty;
  billTo: BillingParty;
  lineItems: LineItem[];
  subtotal: number;
  taxRate: number;
  tax: number;
  total: number;
}

export type FileCategory = "Design" | "Contracts" | "Brand Assets" | "Specs";

export type FileIconType = "figma" | "pdf" | "archive" | "doc" | "sheet" | "image" | "code";

export interface ProjectFile {
  id: string;
  name: string;
  category: FileCategory;
  version: string;
  /** Size in bytes. */
  sizeBytes: number;
  /** ISO date */
  updatedOn: string;
  updatedBy: string;
  iconType: FileIconType;
}

export interface Engagement {
  id: string;
  name: string;
  client: string;
  agency: string;
  clientContact: { name: string; title: string; email: string };
  agencyLead: { name: string; title: string; email: string };
  status: string;
  currentPhase: PhaseId;
  /** ISO dates */
  startDate: string;
  targetLaunch: string;
  budget: { total: number; currency: "EUR" };
}

/* ------------------------------------------------------------------ */
/* People                                                             */
/* ------------------------------------------------------------------ */

export const people = {
  camille: { name: "Camille Moreau", role: "Founder, Atelier Moreau", side: "client", initials: "CM" },
  hugo: { name: "Hugo Laurent", role: "Operations Lead, Atelier Moreau", side: "client", initials: "HL" },
  ines: { name: "Inès Dubois", role: "Engagement Lead", side: "agency", initials: "ID" },
  theo: { name: "Théo Martin", role: "Senior Product Designer", side: "agency", initials: "TM" },
  sana: { name: "Sana Okafor", role: "Lead Front-end Engineer", side: "agency", initials: "SO" },
} as const satisfies Record<string, Author>;

/* ------------------------------------------------------------------ */
/* Engagement                                                         */
/* ------------------------------------------------------------------ */

export const engagement: Engagement = {
  id: "eng-atelier-moreau-2026",
  name: "Atelier Moreau — Brand & Web Relaunch",
  client: "Atelier Moreau",
  agency: "Northbeam Studio Partner",
  clientContact: {
    name: "Camille Moreau",
    title: "Founder & Creative Director",
    email: "camille@ateliermoreau.example",
  },
  agencyLead: {
    name: "Inès Dubois",
    title: "Engagement Lead",
    email: "ines@northbeam-studio.example",
  },
  status: "Phase 3 of 4 — Design & Build",
  currentPhase: "web-build",
  startDate: "2026-09-07",
  targetLaunch: "2027-02-12",
  budget: { total: 64800, currency: "EUR" },
};

export const phases: Phase[] = [
  { id: "discovery", index: 1, label: "Discovery" },
  { id: "visual-system", index: 2, label: "Visual System" },
  { id: "web-build", index: 3, label: "Web Build" },
  { id: "launch-qa", index: 4, label: "Launch QA" },
];

/* ------------------------------------------------------------------ */
/* Timeline milestones                                                */
/* ------------------------------------------------------------------ */

export const milestones: Milestone[] = [
  {
    id: "ms-01",
    phase: "discovery",
    title: "Stakeholder interviews & brand audit",
    description: "Six stakeholder interviews, competitor audit and current-site analytics review.",
    owner: "Inès Dubois",
    deliverable: "Audit report",
    dueDate: "2026-09-25",
    completed: true,
    completedOn: "2026-09-24",
  },
  {
    id: "ms-02",
    phase: "discovery",
    title: "Sitemap & content strategy sign-off",
    description: "Agreed information architecture, 14-page sitemap and content ownership matrix.",
    owner: "Inès Dubois",
    deliverable: "Sitemap",
    dueDate: "2026-10-09",
    completed: true,
    completedOn: "2026-10-08",
  },
  {
    id: "ms-03",
    phase: "visual-system",
    title: "Brand guidelines & logo refinement",
    description: "Refined wordmark, colour system, photography direction and brand guidelines PDF.",
    owner: "Théo Martin",
    deliverable: "Brand guidelines",
    dueDate: "2026-10-30",
    completed: true,
    completedOn: "2026-11-02",
  },
  {
    id: "ms-04",
    phase: "visual-system",
    title: "Design system tokens & type scale",
    description: "Colour, spacing and typography tokens exported for the build team.",
    owner: "Théo Martin",
    deliverable: "Token set",
    dueDate: "2026-11-20",
    completed: true,
    completedOn: "2026-11-19",
  },
  {
    id: "ms-05",
    phase: "web-build",
    title: "Homepage & case study templates",
    description: "Responsive homepage, case study index and detail templates in staging.",
    owner: "Sana Okafor",
    deliverable: "Page templates",
    dueDate: "2026-12-22",
    completed: false,
  },
  {
    id: "ms-06",
    phase: "web-build",
    title: "CMS integration & content migration",
    description: "Headless CMS models, editor roles and migration of 38 legacy projects.",
    owner: "Sana Okafor",
    deliverable: "CMS & content",
    dueDate: "2027-01-22",
    completed: false,
  },
  {
    id: "ms-07",
    phase: "launch-qa",
    title: "Accessibility QA, performance audit & launch",
    description: "WCAG 2.2 AA review, Core Web Vitals budget check, DNS cut-over and go-live.",
    owner: "Inès Dubois",
    deliverable: "Launch checklist",
    dueDate: "2027-02-12",
    completed: false,
  },
];

/**
 * Derives a display status from completion state: the first incomplete
 * milestone is "active", the remaining incomplete ones are "upcoming".
 */
export function getMilestoneStatus(list: Milestone[], id: string): MilestoneStatus {
  const target = list.find((m) => m.id === id);
  if (!target) return "upcoming";
  if (target.completed) return "completed";
  const firstOpen = list.find((m) => !m.completed);
  return firstOpen?.id === id ? "active" : "upcoming";
}

/* ------------------------------------------------------------------ */
/* Deliverable approvals                                              */
/* ------------------------------------------------------------------ */

export const deliverables: Deliverable[] = [
  {
    id: "dlv-homepage-v2-4",
    title: "Homepage & Case Study Layouts v2.4",
    phase: "web-build",
    version: "v2.4",
    status: "Pending Review",
    submittedBy: people.theo,
    submittedOn: "2026-12-15",
    reviewDueBy: "2026-12-19",
    summary:
      "Desktop and mobile layouts for the homepage hero, featured projects rail and case study detail template, updated with the tightened editorial grid.",
    preview: {
      kind: "page-layout",
      aspectRatio: 16 / 10,
      alt: "Wireframe of a homepage with a wide hero, a three-column project grid and a footer band.",
      blocks: 3,
    },
    comments: [
      {
        id: "c-101",
        author: people.theo,
        postedAt: "2026-12-15T09:42:00Z",
        body: "v2.4 moves the featured projects rail above the studio intro and swaps the hero to a full-bleed image crop, as discussed Thursday.",
      },
      {
        id: "c-102",
        author: people.hugo,
        postedAt: "2026-12-16T14:05:00Z",
        body: "Looks great. Can we double-check the case study captions still fit two lines on mobile?",
      },
    ],
  },
  {
    id: "dlv-tokens-type",
    title: "Design System Tokens & Type Scale",
    phase: "visual-system",
    version: "v1.3",
    status: "Approved",
    submittedBy: people.theo,
    submittedOn: "2026-11-14",
    reviewDueBy: "2026-11-19",
    summary:
      "Colour, spacing, radius and elevation tokens plus a 9-step modular type scale, exported as JSON and CSS custom properties.",
    preview: {
      kind: "token-grid",
      aspectRatio: 4 / 3,
      alt: "Grid of colour swatches next to a stack of type specimens from large to small.",
      blocks: 6,
    },
    comments: [
      {
        id: "c-201",
        author: people.theo,
        postedAt: "2026-11-14T10:20:00Z",
        body: "Final token set is attached. The warm neutral ramp now has an extra 50 step for large surfaces.",
      },
      {
        id: "c-202",
        author: people.camille,
        postedAt: "2026-11-19T08:31:00Z",
        body: "Approved — the type scale feels much calmer. Thank you both.",
      },
    ],
  },
  {
    id: "dlv-brand-guidelines",
    title: "Brand Guidelines PDF v1.2",
    phase: "visual-system",
    version: "v1.2",
    status: "Changes Requested",
    submittedBy: people.ines,
    submittedOn: "2026-12-08",
    reviewDueBy: "2026-12-12",
    summary:
      "42-page guidelines covering logo usage, clear space, colour, typography, photography and tone of voice.",
    preview: {
      kind: "document",
      aspectRatio: 3 / 4,
      alt: "Wireframe of a document cover page with a logo block, heading and two columns of text.",
      blocks: 4,
    },
    comments: [
      {
        id: "c-301",
        author: people.ines,
        postedAt: "2026-12-08T16:12:00Z",
        body: "Sharing v1.2 with the new photography direction section (pp. 28–33).",
      },
      {
        id: "c-302",
        author: people.camille,
        postedAt: "2026-12-11T11:47:00Z",
        body: "Could we add a page on co-branding with retail partners and reduce the minimum logo size on print to 18mm?",
      },
      {
        id: "c-303",
        author: people.ines,
        postedAt: "2026-12-11T15:03:00Z",
        body: "Noted — both changes are scheduled for v1.3, due Friday.",
      },
    ],
  },
  {
    id: "dlv-mobile-nav-prototype",
    title: "Interactive Prototype — Mobile Navigation",
    phase: "web-build",
    version: "v0.9",
    status: "Pending Review",
    submittedBy: people.sana,
    submittedOn: "2026-12-17",
    reviewDueBy: "2026-12-23",
    summary:
      "Clickable prototype of the mobile menu, project filters and sticky enquiry button, with reduced-motion variants.",
    preview: {
      kind: "mobile-nav",
      aspectRatio: 9 / 16,
      alt: "Wireframe of a phone screen with a top bar and an expanded navigation list.",
      blocks: 5,
    },
    comments: [
      {
        id: "c-401",
        author: people.sana,
        postedAt: "2026-12-17T13:28:00Z",
        body: "Prototype covers the open/close interaction and the filter sheet. Best reviewed on a phone — link is in the description.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Invoices                                                           */
/* ------------------------------------------------------------------ */

export const VAT_RATE = 0.2;

const agencyBilling: BillingParty = {
  name: "Northbeam Studio Partner SAS",
  attention: "Accounts Receivable",
  addressLines: ["18 Rue des Arts", "69002 Lyon", "France"],
  vatId: "FR 42 918 274 551",
};

const clientBilling: BillingParty = {
  name: "Atelier Moreau SARL",
  attention: "Camille Moreau",
  addressLines: ["7 Passage du Grand Cerf", "75002 Paris", "France"],
  vatId: "FR 08 853 117 402",
};

const roundCurrency = (value: number): number => Math.round(value * 100) / 100;

function line(
  description: string,
  quantity: number,
  unit: LineItem["unit"],
  unitPrice: number,
): LineItem {
  return { description, quantity, unit, unitPrice, amount: roundCurrency(quantity * unitPrice) };
}

interface InvoiceInput {
  number: string;
  title: string;
  status: InvoiceStatus;
  issuedOn: string;
  dueDate: string;
  paidOn?: string;
  lineItems: LineItem[];
}

function buildInvoice(input: InvoiceInput): Invoice {
  const subtotal = roundCurrency(input.lineItems.reduce((sum, item) => sum + item.amount, 0));
  const tax = roundCurrency(subtotal * VAT_RATE);
  return {
    id: input.number.toLowerCase(),
    currency: "EUR",
    from: agencyBilling,
    billTo: clientBilling,
    taxRate: VAT_RATE,
    subtotal,
    tax,
    total: roundCurrency(subtotal + tax),
    ...input,
  };
}

export const invoices: Invoice[] = [
  buildInvoice({
    number: "INV-2026-038",
    title: "Discovery & brand audit",
    status: "Paid",
    issuedOn: "2026-09-30",
    dueDate: "2026-10-30",
    paidOn: "2026-10-21",
    lineItems: [
      line("Stakeholder interviews & synthesis", 3, "days", 850),
      line("Competitive & brand audit", 4, "days", 850),
      line("Analytics review & reporting", 1, "fixed", 1200),
    ],
  }),
  buildInvoice({
    number: "INV-2026-039",
    title: "Information architecture & content strategy",
    status: "Paid",
    issuedOn: "2026-10-12",
    dueDate: "2026-11-11",
    paidOn: "2026-11-04",
    lineItems: [
      line("Sitemap & user flows", 5, "days", 850),
      line("Content strategy workshop", 1, "fixed", 1800),
      line("Content ownership matrix", 12, "hours", 110),
    ],
  }),
  buildInvoice({
    number: "INV-2026-040",
    title: "Visual system — brand guidelines",
    status: "Paid",
    issuedOn: "2026-11-03",
    dueDate: "2026-12-03",
    paidOn: "2026-11-28",
    lineItems: [
      line("Logo refinement & wordmark", 1, "fixed", 4200),
      line("Brand guidelines document", 6, "days", 850),
      line("Typeface licence (web, 250k views)", 1, "licence", 640),
    ],
  }),
  buildInvoice({
    number: "INV-2026-041",
    title: "Visual system — design tokens & type scale",
    status: "Overdue",
    issuedOn: "2026-11-20",
    dueDate: "2026-12-10",
    lineItems: [
      line("Design token architecture", 4, "days", 850),
      line("Modular type scale & specimens", 2, "days", 850),
      line("Token export pipeline (JSON / CSS)", 10, "hours", 110),
    ],
  }),
  buildInvoice({
    number: "INV-2026-042",
    title: "Web build — sprint 1",
    status: "Pending",
    issuedOn: "2026-12-05",
    dueDate: "2027-01-04",
    lineItems: [
      line("Homepage & case study templates", 8, "days", 920),
      line("Responsive QA across breakpoints", 16, "hours", 110),
      line("Staging environment & CI setup", 1, "fixed", 950),
    ],
  }),
  buildInvoice({
    number: "INV-2026-043",
    title: "Web build — sprint 2 (deposit)",
    status: "Pending",
    issuedOn: "2026-12-16",
    dueDate: "2027-01-15",
    lineItems: [
      line("CMS modelling & editor roles (50% deposit)", 1, "fixed", 3600),
      line("Mobile navigation prototype", 3, "days", 920),
    ],
  }),
];

/* ------------------------------------------------------------------ */
/* Project files                                                      */
/* ------------------------------------------------------------------ */

export const fileCategories: FileCategory[] = ["Design", "Contracts", "Brand Assets", "Specs"];

export const files: ProjectFile[] = [
  {
    id: "file-01",
    name: "Homepage & Case Study Layouts.fig",
    category: "Design",
    version: "v2.4",
    sizeBytes: 48_640_000,
    updatedOn: "2026-12-15",
    updatedBy: "Théo Martin",
    iconType: "figma",
  },
  {
    id: "file-02",
    name: "Mobile Navigation Prototype.fig",
    category: "Design",
    version: "v0.9",
    sizeBytes: 21_380_000,
    updatedOn: "2026-12-17",
    updatedBy: "Sana Okafor",
    iconType: "figma",
  },
  {
    id: "file-03",
    name: "Master Services Agreement — signed.pdf",
    category: "Contracts",
    version: "v1.0",
    sizeBytes: 1_240_000,
    updatedOn: "2026-09-04",
    updatedBy: "Inès Dubois",
    iconType: "pdf",
  },
  {
    id: "file-04",
    name: "Statement of Work — Phase 3 Web Build.pdf",
    category: "Contracts",
    version: "v1.1",
    sizeBytes: 684_000,
    updatedOn: "2026-11-24",
    updatedBy: "Inès Dubois",
    iconType: "doc",
  },
  {
    id: "file-05",
    name: "Brand Guidelines.pdf",
    category: "Brand Assets",
    version: "v1.2",
    sizeBytes: 18_920_000,
    updatedOn: "2026-12-08",
    updatedBy: "Inès Dubois",
    iconType: "pdf",
  },
  {
    id: "file-06",
    name: "Logo Pack — SVG, PNG, EPS.zip",
    category: "Brand Assets",
    version: "v2.0",
    sizeBytes: 12_450_000,
    updatedOn: "2026-11-02",
    updatedBy: "Théo Martin",
    iconType: "archive",
  },
  {
    id: "file-07",
    name: "design-tokens.json",
    category: "Specs",
    version: "v1.3",
    sizeBytes: 38_400,
    updatedOn: "2026-11-19",
    updatedBy: "Théo Martin",
    iconType: "code",
  },
  {
    id: "file-08",
    name: "CMS Content Model & Migration Plan.xlsx",
    category: "Specs",
    version: "v0.6",
    sizeBytes: 412_000,
    updatedOn: "2026-12-12",
    updatedBy: "Sana Okafor",
    iconType: "sheet",
  },
];

/* ------------------------------------------------------------------ */
/* Formatting helpers                                                 */
/* ------------------------------------------------------------------ */

const currencyFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso));
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1_000) return `${bytes} B`;
  if (bytes < 1_000_000) return `${(bytes / 1_000).toFixed(1)} KB`;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
