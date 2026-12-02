import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";
import { WISDOM_QUOTES } from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how Wisdomly works in five simple steps: discover a quotation, find words that resonate, save your favourites, share insights, and return offline anytime.",
};

const WALKTHROUGH_STEPS = [
  {
    number: "01",
    label: "Open & Read",
    title: "Discover a quotation.",
    description:
      "Launch Wisdomly and land straight on a clean, paper-toned folio. There are no login screens, tutorials, or setup wizards standing between you and your first thought of the day.",
    detailTitle: "Immediate Entry",
    detailCopy:
      "Every session opens directly to an attributed quotation from the curated collection.",
    quoteSample: WISDOM_QUOTES[0],
  },
  {
    number: "02",
    label: "Turn the Page",
    title: "Find words that resonate.",
    description:
      "Looking for a different angle or a quiet reminder? Tap “Turn the Page” to step gracefully to another quotation from classical philosophers, poets, essayists, and thinkers.",
    detailTitle: "Unrushed Pacing",
    detailCopy:
      "Designed for deliberate reading rather than rapid scrolling — one idea on screen at a time.",
    quoteSample: WISDOM_QUOTES[3],
  },
  {
    number: "03",
    label: "Collected Wisdom",
    title: "Save your favourite wisdom.",
    description:
      "When a passage strikes a chord, tap the bookmark icon. It is added immediately to your personal Collected Wisdom shelf, stored locally on your device.",
    detailTitle: "Private Local Library",
    detailCopy:
      "Revisit your numbered collection anytime from the top masthead, or swipe to curate your shelf.",
    quoteSample: WISDOM_QUOTES[1],
  },
  {
    number: "04",
    label: "Pass It Along",
    title: "Share meaningful insights.",
    description:
      "Tap the share icon to send any quotation — complete with accurate author attribution — to a friend, family member, or study group using your Android share sheet.",
    detailTitle: "Clean Attribution",
    detailCopy:
      "Shared quotes arrive cleanly formatted with both the passage and the thinker’s name.",
    quoteSample: WISDOM_QUOTES[4],
  },
  {
    number: "05",
    label: "Always Ready",
    title: "Return whenever you need inspiration.",
    description:
      "Because Wisdomly keeps its entire library and your saved shelf offline on your phone, you can step back into a calm moment anywhere — even in airplane mode.",
    detailTitle: "Zero Connectivity Required",
    detailCopy:
      "No network dependency, no ads loading in the background, and no battery drain.",
    quoteSample: WISDOM_QUOTES[7],
  },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="The Experience"
        breadcrumb="How It Works"
        title="Wisdom in five unhurried steps."
        description="Wisdomly is intentionally effortless. From the moment you open the app, everything is built around quiet discovery, personal keeping, and thoughtful sharing."
      />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="divide-y divide-ivory-300 border-t border-b border-ivory-300">
            {WALKTHROUGH_STEPS.map((item) => (
              <div
                key={item.number}
                className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Step Number & Label */}
                <div className="lg:col-span-3 flex lg:flex-col items-baseline lg:items-start justify-between gap-4">
                  <span className="font-serif italic text-5xl md:text-6xl font-bold text-brand-500">
                    {item.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-espresso-500">
                    {item.label}
                  </span>
                </div>

                {/* Narrative */}
                <div className="lg:col-span-5 space-y-4">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso-950 tracking-tight">
                    {item.title}
                  </h2>
                  <p className="text-base text-espresso-600 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-3 border-t border-ivory-300/80">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-950 font-semibold">
                      {item.detailTitle}
                    </p>
                    <p className="text-sm text-espresso-500 mt-1">
                      {item.detailCopy}
                    </p>
                  </div>
                </div>

                {/* Editorial Folio Sample */}
                <div className="lg:col-span-4">
                  <div className="bg-[#F5EEDC] border border-ivory-400 p-6 rounded-md">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 block mb-4">
                      {item.quoteSample.folio} · {item.quoteSample.topic}
                    </span>
                    <div className="flex gap-3.5 items-stretch mb-5">
                      <div className="w-[2px] bg-brand-500 shrink-0" />
                      <p className="font-serif italic text-lg text-ink-800 leading-snug">
                        “{item.quoteSample.text}”
                      </p>
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-800 font-semibold">
                      — {item.quoteSample.author}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="font-serif italic text-xl text-espresso-700">
              Curious what kind of passages await inside?
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-ivory-200 border border-ivory-400 text-espresso-950 hover:bg-ivory-300 rounded-md transition-colors"
              >
                <span>Explore Quotations</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/download"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md transition-colors"
              >
                <span>Download on Android</span>
                <ArrowRight size={14} className="text-brand-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
