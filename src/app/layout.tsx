import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/seo/JsonLd";
import { rootMetadata } from "@/lib/seo/metadata";
import { siteGraph } from "@/lib/seo/schema";
import "./globals.css";

/** Primary typeface: body text, headings, navigation, buttons and UI (original banner sans). */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Secondary display typeface: italic lines and editorial highlights (original banner italic). */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body id="top" className="flex min-h-full flex-col">
        <Navbar />
        {children}
        <Footer />
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}
