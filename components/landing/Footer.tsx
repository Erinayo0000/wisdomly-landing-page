import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowUpRight } from "lucide-react";
import {
  CONTACT_EMAIL,
  DEVELOPER_STORE_URL,
  PLAY_STORE_URL,
} from "@/lib/wisdom-data";

export function Footer() {
  return (
    <footer className="bg-espresso-950 text-ivory-200 border-t border-espresso-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-espresso-800">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 relative overflow-hidden rounded-lg border border-ivory-100/15">
                <Image
                  src="/app_logo.svg"
                  alt="Wisdomly logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-ivory-100 tracking-tight block leading-none">
                  Wisdomly
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-400 mt-1 block">
                  Est. 2026
                </span>
              </div>
            </Link>

            <p className="font-serif italic text-lg text-ivory-100/90">
              “Timeless wisdom. One quote at a time.”
            </p>

            <p className="text-sm text-espresso-400 leading-relaxed max-w-sm">
              Discover meaningful words from philosophers, poets, writers, and
              thinkers. Calm, ad-free, and offline-friendly for daily
              reflection.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] bg-brand-400 text-espresso-950 hover:bg-brand-300 rounded-md transition-colors"
              >
                <span>Google Play</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-ivory-200 border border-espresso-700 hover:border-brand-400/60 rounded-md transition-colors"
              >
                <Mail size={14} className="text-brand-400" />
                <span>{CONTACT_EMAIL}</span>
              </Link>
            </div>
          </div>

          {/* Product Navigation */}
          <div className="md:col-span-2 md:col-start-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-400 mb-5">
              Product
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/features"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Explore Wisdom
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/download"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Download App
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-400 mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Our Team
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Platform */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-400 mb-5">
              Legal & Store
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-espresso-400 hover:text-ivory-100 transition-colors"
                >
                  <span>Android on Google Play</span>
                  <ArrowUpRight size={13} />
                </Link>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-espresso-500">
                  <span>iOS App Store</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-espresso-700 text-brand-300 rounded">
                    Coming Soon
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-sm text-espresso-400">
              © 2026 Wisdomly. Published by{" "}
              <Link
                href={DEVELOPER_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory-100 font-semibold underline decoration-espresso-600 underline-offset-4 hover:text-brand-400 transition-colors"
              >
                K’ ELEGANCE UNI.
              </Link>
              . All rights reserved.
            </p>
            <p className="text-xs text-espresso-500">
              A subsidiary of SLEY LTD · Timeless wisdom, one quote at a time.
            </p>
          </div>

          <p className="font-serif italic text-sm text-espresso-400 shrink-0">
            wisdomly.top — Calm editorial wisdom
          </p>
        </div>
      </div>
    </footer>
  );
}
