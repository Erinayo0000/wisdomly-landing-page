import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/wisdom-data";

export function PricingPreview() {
  return (
    <section className="py-24 md:py-32 bg-ivory-200/65 border-y border-ivory-300">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-brand-500" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
              Availability &amp; Pricing
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight mb-4">
            Simple, transparent access.
          </h2>
          <p className="text-base md:text-lg text-espresso-600 leading-relaxed">
            Wisdomly is currently free to download and use on Android with no
            subscriptions, paywalls, or advertisements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Current Free Offering */}
          <div className="bg-ivory-100 border-2 border-ink-800 rounded-lg p-8 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Available Now
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 bg-ink-800 text-ivory-100 rounded">
                  Current Release
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-espresso-950 mb-2">
                Wisdomly Reader
              </h3>
              <p className="text-sm text-espresso-600 mb-6">
                The complete Android reading experience, available immediately
                without an account.
              </p>

              <div className="flex items-baseline gap-2 pb-6 border-b border-ivory-300">
                <span className="font-serif text-5xl font-bold text-espresso-950">
                  Free
                </span>
                <span className="text-sm text-espresso-500">
                  · No ads or hidden fees
                </span>
              </div>

              <ul className="space-y-3.5 pt-6 text-sm text-espresso-700">
                {[
                  "Full curated quotation library included",
                  "100% offline reading without internet access",
                  "Save favourite quotes locally to Collected Wisdom",
                  "One-tap sharing with clean author attribution",
                  "Zero accounts, tracking, or banner advertisements",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      size={16}
                      className="text-brand-600 shrink-0 mt-0.5"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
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
                Explore Sample Quotes
              </Link>
            </div>
          </div>

          {/* Clearly Labelled Proposed Future Edition */}
          <div className="bg-ivory-100/70 border border-ivory-300 rounded-lg p-8 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-espresso-500 font-semibold">
                  Illustrative Roadmap
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 bg-brand-100 text-brand-700 border border-brand-200 rounded">
                  Proposed · Not Active
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-espresso-950 mb-2">
                Supporter &amp; Extended Editions
              </h3>
              <p className="text-sm text-espresso-600 mb-6">
                Proposed future options shown for roadmap transparency. No paid
                subscriptions or checkout flows exist today.
              </p>

              <div className="flex items-baseline gap-2 pb-6 border-b border-ivory-300">
                <span className="font-serif text-4xl font-bold text-espresso-700">
                  TBD
                </span>
                <span className="text-sm text-espresso-500">
                  · Illustrative only
                </span>
              </div>

              <ul className="space-y-3.5 pt-6 text-sm text-espresso-600">
                {[
                  "iOS App Store edition (currently marked Coming Soon)",
                  "Proposed thematic quotation volumes and seasonal anthologies",
                  "Optional supporter patronage to fund editorial curation",
                  "Core Android quotation reader remains permanently free",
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
                href="/pricing"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
              >
                <span>View Full Pricing &amp; Plan Comparison</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
