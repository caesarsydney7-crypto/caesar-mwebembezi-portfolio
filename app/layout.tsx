import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caesar Mwebembezi — Web Designer & Digital Creative",
  description: "The portfolio of Caesar Mwebembezi. Crafting thoughtful digital experiences through web design, frontend development and creative technology.",
  applicationName: "Caesar Mwebembezi Portfolio",
  twitter: { card: "summary_large_image", title: "Caesar Mwebembezi — Web Designer", description: "Designing digital experiences with clarity, character and purpose." },
  openGraph: {
    title: "Caesar Mwebembezi — Digital Creative",
    description: "Designing digital experiences with clarity, character and purpose.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
