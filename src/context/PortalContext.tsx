"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import {
  deliverables as initialDeliverables,
  invoices as initialInvoices,
  milestones as initialMilestones,
  people,
  type Author,
  type Comment,
  type Deliverable,
  type DeliverableStatus,
  type FileCategory,
  type Invoice,
  type InvoiceStatus,
  type Milestone,
} from "@/data/portalData";

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type PortalTab = "timeline" | "approvals" | "invoices" | "files";

export const portalTabs: { id: PortalTab; label: string }[] = [
  { id: "timeline", label: "Timeline" },
  { id: "approvals", label: "Approvals" },
  { id: "invoices", label: "Invoices" },
  { id: "files", label: "Files" },
];

export type InvoiceFilter = "All" | InvoiceStatus;
export type FileFilter = "All" | FileCategory;

export type ToastTone = "success" | "info" | "warning";

export interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface PortalState {
  milestones: Milestone[];
  deliverables: Deliverable[];
  invoices: Invoice[];
  activeTab: PortalTab;
  invoiceFilter: InvoiceFilter;
  fileFilter: FileFilter;
  /** Invoice whose detail drawer is open (Invoices tab only). */
  selectedInvoiceId: string | null;
  toast: Toast | null;
}

type Action =
  | { type: "toggleMilestone"; id: string; today: string }
  | { type: "setDeliverableStatus"; id: string; status: DeliverableStatus }
  | { type: "addComment"; deliverableId: string; comment: Comment }
  | { type: "markInvoicePaid"; id: string; today: string }
  | { type: "setActiveTab"; tab: PortalTab }
  | { type: "setInvoiceFilter"; filter: InvoiceFilter }
  | { type: "setFileFilter"; filter: FileFilter }
  | { type: "setSelectedInvoice"; id: string | null }
  | { type: "showToast"; toast: Toast }
  | { type: "dismissToast"; id?: number }
  | { type: "reset" };

/* ------------------------------------------------------------------ */
/* Reducer                                                            */
/* ------------------------------------------------------------------ */

export function createInitialPortalState(): PortalState {
  return {
    milestones: initialMilestones.map((m) => ({ ...m })),
    deliverables: initialDeliverables.map((d) => ({ ...d, comments: [...d.comments] })),
    invoices: initialInvoices.map((i) => ({ ...i })),
    activeTab: "timeline",
    invoiceFilter: "All",
    fileFilter: "All",
    selectedInvoiceId: null,
    toast: null,
  };
}

function portalReducer(state: PortalState, action: Action): PortalState {
  switch (action.type) {
    case "toggleMilestone":
      return {
        ...state,
        milestones: state.milestones.map((m) =>
          m.id === action.id
            ? { ...m, completed: !m.completed, completedOn: m.completed ? undefined : action.today }
            : m,
        ),
      };
    case "setDeliverableStatus":
      return {
        ...state,
        deliverables: state.deliverables.map((d) =>
          d.id === action.id ? { ...d, status: action.status } : d,
        ),
      };
    case "addComment":
      return {
        ...state,
        deliverables: state.deliverables.map((d) =>
          d.id === action.deliverableId ? { ...d, comments: [...d.comments, action.comment] } : d,
        ),
      };
    case "markInvoicePaid":
      return {
        ...state,
        invoices: state.invoices.map((i) =>
          i.id === action.id && i.status !== "Paid"
            ? { ...i, status: "Paid", paidOn: action.today }
            : i,
        ),
      };
    case "setActiveTab":
      if (state.activeTab === action.tab) return state;
      // Leaving a tab closes any drawer that belonged to it.
      return { ...state, activeTab: action.tab, selectedInvoiceId: null };
    case "setInvoiceFilter":
      return { ...state, invoiceFilter: action.filter };
    case "setFileFilter":
      return { ...state, fileFilter: action.filter };
    case "setSelectedInvoice":
      return { ...state, selectedInvoiceId: action.id };
    case "showToast":
      return { ...state, toast: action.toast };
    case "dismissToast":
      if (!state.toast) return state;
      if (action.id !== undefined && state.toast.id !== action.id) return state;
      return { ...state, toast: null };
    case "reset":
      return { ...createInitialPortalState(), activeTab: state.activeTab };
    default:
      return state;
  }
}

/* ------------------------------------------------------------------ */
/* Context                                                            */
/* ------------------------------------------------------------------ */

export interface PortalActions {
  toggleMilestone: (id: string) => void;
  approveDeliverable: (id: string) => void;
  requestChanges: (id: string, note?: string) => void;
  addComment: (deliverableId: string, body: string, author?: Author) => void;
  markInvoicePaid: (id: string) => void;
  setActiveTab: (tab: PortalTab) => void;
  setInvoiceFilter: (filter: InvoiceFilter) => void;
  setFileFilter: (filter: FileFilter) => void;
  /** Opens (or closes, with `null`) the invoice detail drawer. Switches to the Invoices tab when opening. */
  setSelectedInvoice: (id: string | null) => void;
  showToast: (message: string, tone?: ToastTone) => void;
  dismissToast: () => void;
  resetDemo: () => void;
}

export interface PortalContextValue extends PortalState, PortalActions {}

const PortalContext = createContext<PortalContextValue | null>(null);

const TOAST_DURATION_MS = 3600;

const todayIso = (): string => new Date().toISOString().slice(0, 10);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(portalReducer, undefined, createInitialPortalState);
  const toastSeq = useRef(0);
  const commentSeq = useRef(0);

  // Auto-dismiss the current toast after a short delay.
  useEffect(() => {
    if (!state.toast) return;
    const { id } = state.toast;
    const timer = window.setTimeout(() => dispatch({ type: "dismissToast", id }), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [state.toast]);

  const showToast = useCallback((message: string, tone: ToastTone = "success") => {
    toastSeq.current += 1;
    dispatch({ type: "showToast", toast: { id: toastSeq.current, message, tone } });
  }, []);

  const findTitle = useCallback(
    <T extends { id: string }>(list: T[], id: string, key: (item: T) => string): string => {
      const item = list.find((entry) => entry.id === id);
      return item ? key(item) : "Item";
    },
    [],
  );

  const appendComment = useCallback((deliverableId: string, body: string, author: Author) => {
    const trimmed = body.trim();
    if (!trimmed) return false;
    commentSeq.current += 1;
    dispatch({
      type: "addComment",
      deliverableId,
      comment: {
        id: `c-live-${commentSeq.current}`,
        author,
        postedAt: new Date().toISOString(),
        body: trimmed,
      },
    });
    return true;
  }, []);

  const actions = useMemo<PortalActions>(
    () => ({
      toggleMilestone: (id) => {
        const milestone = state.milestones.find((m) => m.id === id);
        dispatch({ type: "toggleMilestone", id, today: todayIso() });
        if (milestone) {
          showToast(
            milestone.completed
              ? `Reopened “${milestone.title}”`
              : `Marked “${milestone.title}” complete`,
            milestone.completed ? "info" : "success",
          );
        }
      },
      approveDeliverable: (id) => {
        dispatch({ type: "setDeliverableStatus", id, status: "Approved" });
        showToast(`Approved ${findTitle(state.deliverables, id, (d) => d.title)}`, "success");
      },
      requestChanges: (id, note) => {
        dispatch({ type: "setDeliverableStatus", id, status: "Changes Requested" });
        if (note) appendComment(id, note, people.camille);
        showToast(`Requested changes on ${findTitle(state.deliverables, id, (d) => d.title)}`, "warning");
      },
      addComment: (deliverableId, body, author = people.camille) => {
        if (appendComment(deliverableId, body, author)) {
          showToast("Comment added to thread", "info");
        }
      },
      markInvoicePaid: (id) => {
        const invoice = state.invoices.find((i) => i.id === id);
        if (!invoice || invoice.status === "Paid") return;
        dispatch({ type: "markInvoicePaid", id, today: todayIso() });
        showToast(`${invoice.number} marked as paid (demo)`, "success");
      },
      setActiveTab: (tab) => dispatch({ type: "setActiveTab", tab }),
      setInvoiceFilter: (filter) => dispatch({ type: "setInvoiceFilter", filter }),
      setFileFilter: (filter) => dispatch({ type: "setFileFilter", filter }),
      setSelectedInvoice: (id) => {
        if (id) dispatch({ type: "setActiveTab", tab: "invoices" });
        dispatch({ type: "setSelectedInvoice", id });
      },
      showToast,
      dismissToast: () => dispatch({ type: "dismissToast" }),
      resetDemo: () => {
        dispatch({ type: "reset" });
        showToast("Demo data reset", "info");
      },
    }),
    [state.milestones, state.deliverables, state.invoices, showToast, findTitle, appendComment],
  );

  const value = useMemo<PortalContextValue>(() => ({ ...state, ...actions }), [state, actions]);

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error("usePortal must be used within a <PortalProvider>.");
  }
  return ctx;
}
