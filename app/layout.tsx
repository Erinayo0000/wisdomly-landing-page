import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wisdomly.top"),
  title: {
    default: "Wisdomly — Timeless Wisdom. One Quote at a Time.",
    template: "%s | Wisdomly",
  },
  description:
    "Discover meaningful quotations from philosophers, poets, writers, and thinkers. A calm, ad-free, offline-first Android wisdom companion by K’ ELEGANCE UNI. (SLEY LTD).",
  keywords: [
    "Wisdomly",
    "daily wisdom",
    "philosophical quotes",
    "inspirational quotations",
    "offline quote app",
    "Android wisdom app",
    "mindful reading",
  ],
  authors: [{ name: "K’ ELEGANCE UNI." }],
  creator: "K’ ELEGANCE UNI.",
  publisher: "SLEY LTD",
  icons: {
    icon: "/app_logo.svg",
    apple: "/app_logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.wisdomly.top",
    siteName: "Wisdomly",
    title: "Wisdomly — Timeless Wisdom. One Quote at a Time.",
    description:
      "Discover meaningful words from great thinkers, find inspiration in everyday moments, and keep the wisdom that speaks to you.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wisdomly — Timeless Wisdom. One Quote at a Time.",
    description:
      "A calm, ad-free quotation companion for timeless reflection and daily insight.",
  },
  verification: {
    google: "8ZKSuPzuICo9kM0DDLId-4G7pOhkbcUOBtHoP9G2pbc",
  },
  alternates: {
    canonical: "https://www.wisdomly.top",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable} scroll-smooth`}
    >
      <body className="antialiased bg-ivory-100 text-espresso-950 font-sans overflow-x-hidden">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
