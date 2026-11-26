import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { artist } from "@/lib/content";
import "./globals.css";
import OjdznCredit from "../components/OjdznCredit";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "wdth"],
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: `${artist.name} — Fabric collage artist`,
    template: `%s — ${artist.name}`,
  },
  description:
    "Theophilus Agwunwa is a fabric collage artist based in Abuja, Nigeria, turning discarded cloth into portraits of tenderness, memory and second chances.",
  openGraph: {
    images: ["/images/blue-headwrap.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <OjdznCredit from="theophilusagwu" />
      </body>
    </html>
  );
}
