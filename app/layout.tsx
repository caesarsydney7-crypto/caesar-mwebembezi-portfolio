import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caesar Mwebembezi — Web Designer & Digital Creative",
  description: "The portfolio of Caesar Mwebembezi. Crafting thoughtful digital experiences through web design, frontend development and creative technology.",
  metadataBase: new URL("https://caesar-mwebembezi-portfolio.vercel.app"),
  openGraph: {
    title: "Caesar Mwebembezi — Digital Creative",
    description: "Designing digital experiences with clarity, character and purpose.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
