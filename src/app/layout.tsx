import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PortalProvider } from "@/context/PortalContext";
import "@/styles/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetBrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const siteDescription =
  "Northbeam is the calm client portal for agencies: shared timelines, deliverable approvals, invoices and files in one crisp workspace.";

export const metadata: Metadata = {
  metadataBase: new URL("https://northbeam.example"),
  title: {
    default: "Northbeam — Client portal for agencies",
    template: "%s — Northbeam",
  },
  description: siteDescription,
  applicationName: "Northbeam",
  keywords: ["client portal", "agency software", "deliverable approvals", "invoicing", "B2B SaaS"],
  openGraph: {
    type: "website",
    siteName: "Northbeam",
    title: "Northbeam — Client portal for agencies",
    description: siteDescription,
    url: "/",
    locale: "en_GB",
  },
  twitter: {
    card: "summary",
    title: "Northbeam — Client portal for agencies",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <PortalProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </PortalProvider>
      </body>
    </html>
  );
}
