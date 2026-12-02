import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";
import { PLAY_STORE_URL } from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Wisdomly pricing and availability: free forever on Google Play with zero ads, zero accounts, and proposed future editions clearly marked.",
};

const COMPARISON_ROWS = [
  {
    feature: "Curated quotation folio",
    free: true,
    proposed: true,
  },
  {
    feature: "100% offline reading",
    free: true,
    proposed: true,
  },
  {
    feature: "Save favourite quotes locally",
    free: true,
    proposed: true,
  },
  {
    feature: "One-tap sharing with attribution",
    free: true,
    proposed: true,
  },
  {
    feature: "Zero advertisements & zero tracking",
    free: true,
    proposed: true,
  },
  {
    feature: "iOS App Store release",
    free: "Coming Soon",
    proposed: "Coming Soon",
  },
  {
    feature: "Extended thematic volumes (Proposed)",
    free: false,
    proposed: "Proposed",
  },
  {
    feature: "Optional supporter patronage (Proposed)",
    free: false,
    proposed: "Proposed",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Pricing & Availability"
        breadcrumb="Pricing"
        title="Free to read. Built without paywalls."
        description="Wisdomly is currently completely free on Google Play with no active paid subscriptions or checkout flows. Any future tiers below are marked clearly as proposed."
      />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 space-y-20">
          {/* Transparency Banner */}
          <div className="bg-ivory-200 border border-ivory-400 rounded-md p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                Pricing Status Notice
              </span>
              <p className="text-sm md:text-base text-espresso-800">
                Today, <strong>Wisdomly Reader</strong> is our sole live
                release and is <strong>100% free</strong>. Future supporter or
                extended editions shown here are illustrative proposals only —
                there is no checkout or paid billing.
              </p>
            </div>
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md shrink-0 transition-colors"
            >
              <span>Get Free App</span>
              <ArrowRight size={14} className="text-brand-400" />
            </Link>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Active Free Plan */}
            <div className="bg-ivory-50 border-2 border-ink-800 rounded-lg p-8 md:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                    Live on Google Play
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 bg-ink-800 text-ivory-100 rounded">
                    Active Plan
                  </span>
                </div>

                <h2 className="font-serif text-3xl font-bold text-espresso-950 mb-2">
                  Wisdomly Reader
                </h2>
                <p className="text-sm text-espresso-600 mb-6">
                  Everything currently shipped in the Wisdomly Android
                  application.
                </p>

                <div className="flex items-baseline gap-2 pb-6 border-b border-ivory-300">
                  <span className="font-serif text-5xl font-bold text-espresso-950">
                    $0
                  </span>
                  <span className="text-sm text-espresso-500">
                    / forever · Free download
                  </span>
                </div>

                <ul className="space-y-3.5 pt-6 text-sm text-espresso-700">
                  {[
                    "Complete curated quotation library",
                    "Works 100% offline with zero network dependency",
                    "Collected Wisdom bookmark shelf stored on-device",
                    "Share quotes cleanly to any messaging or social app",
                    "No ads, no sign-up, no personal tracking",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="text-brand-600 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md transition-colors"
                >
                  <span>Download on Google Play</span>
                  <ArrowRight size={14} className="text-brand-400" />
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-ivory-400 text-espresso-950 hover:bg-ivory-200 rounded-md transition-colors"
                >
                  Explore Wisdom
                </Link>
              </div>
            </div>

            {/* Proposed Future Plan */}
            <div className="bg-ivory-200/50 border border-ivory-300 rounded-lg p-8 md:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-espresso-500 font-semibold">
                    Illustrative Proposal
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 bg-brand-100 text-brand-700 border border-brand-200 rounded">
                    Proposed · Not Available
                  </span>
                </div>

                <h2 className="font-serif text-3xl font-bold text-espresso-950 mb-2">
                  Wisdomly Patron Edition
                </h2>
                <p className="text-sm text-espresso-600 mb-6">
                  A proposed optional edition under consideration for future
                  editorial expansion. Not available for purchase.
                </p>

                <div className="flex items-baseline gap-2 pb-6 border-b border-ivory-300">
                  <span className="font-serif text-4xl font-bold text-espresso-700">
                    Proposed
                  </span>
                  <span className="text-sm text-espresso-500">
                    · Pricing not yet established
                  </span>
                </div>

                <ul className="space-y-3.5 pt-6 text-sm text-espresso-600">
                  {[
                    "Includes all core Wisdomly Reader capabilities",
                    "Proposed seasonal and thematic quotation anthologies",
                    "Proposed extended thinker biographies and reading notes",
                    "Voluntary patronage to sustain ad-free independent curation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
                >
                  <span>Share Feedback on Future Editions</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Feature Comparison Table */}
          <div>
            <div className="mb-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 block mb-2">
                Comparison
              </span>
              <h2 className="font-serif text-3xl font-bold text-espresso-950">
                What is included today vs. proposed roadmap
              </h2>
            </div>

            <div className="overflow-x-auto border border-ivory-300 rounded-md bg-ivory-50">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-ivory-300 bg-ivory-200/70">
                    <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-espresso-600">
                      Capability
                    </th>
                    <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-espresso-950">
                      Reader (Free Now)
                    </th>
                    <th className="py-4 px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-espresso-500">
                      Patron (Proposed)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-300 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-4 px-6 font-medium text-espresso-950">
                        {row.feature}
                      </td>
                      <td className="py-4 px-6">
                        {row.free === true ? (
                          <Check size={17} className="text-brand-600" />
                        ) : row.free === false ? (
                          <Minus size={16} className="text-espresso-400" />
                        ) : (
                          <span className="font-mono text-xs text-espresso-600">
                            {row.free}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        {row.proposed === true ? (
                          <Check size={17} className="text-espresso-700" />
                        ) : row.proposed === false ? (
                          <Minus size={16} className="text-espresso-400" />
                        ) : (
                          <span className="font-mono text-xs text-brand-600">
                            {row.proposed}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
