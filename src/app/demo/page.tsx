import type { Metadata } from "next";
import PortalShell from "@/components/PortalShell";
import { engagement } from "@/data/portalData";

export const metadata: Metadata = {
  title: "Live Demo",
  description: `Explore a live Northbeam client portal for ${engagement.name}: timeline, approvals, invoices and files.`,
  openGraph: { title: "Live Demo — Northbeam", url: "/demo/" },
};

export default function DemoPage() {
  return <PortalShell />;
}
