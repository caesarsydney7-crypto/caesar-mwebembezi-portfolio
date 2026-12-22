import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://caesar-mwebembezi-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Caesar Mwebembezi — Web Designer & Digital Creative",
    template: "%s | Caesar Mwebembezi",
  },
  description:
    "The portfolio of Caesar Mwebembezi. Thoughtful web design, frontend development and digital product experiences from Kampala, Uganda.",
  applicationName: "Caesar Mwebembezi Portfolio",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  twitter: {
    card: "summary",
    title: "Caesar Mwebembezi — Web Designer",
    description: "Designing digital experiences with clarity, character and purpose.",
  },
  openGraph: {
    title: "Caesar Mwebembezi — Digital Creative",
    description: "Designing digital experiences with clarity, character and purpose.",
    url: siteUrl,
    siteName: "Caesar Mwebembezi",
    locale: "en_UG",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-UG"><body>{children}</body></html>;
}
