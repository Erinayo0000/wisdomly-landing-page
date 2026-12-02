import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";
import {
  DEVELOPER_STORE_URL,
  EDITORIAL_IMAGES,
} from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why Wisdomly exists: our mission to make timeless insight calm, accessible, and distraction-free, published by K’ ELEGANCE UNI. under SLEY LTD.",
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Intelligence Over Volume",
    description:
      "Rather than overwhelming readers with tens of thousands of unverified entries, Wisdomly focuses on concise quotations from philosophers, poets, writers, and historical thinkers that repay quiet thought.",
  },
  {
    number: "02",
    title: "Simplicity as Respect",
    description:
      "Every element removed — feeds, streaks, pop-ups, advertisements — is space returned to your attention. Opening Wisdomly feels like opening a pocket notebook.",
  },
  {
    number: "03",
    title: "Reflection in Everyday Life",
    description:
      "Great ideas belong in daily moments, not only in libraries. Wisdomly turns a brief pause into an opportunity for perspective, grounding, and clarity.",
  },
  {
    number: "04",
    title: "Privacy Without Compromise",
    description:
      "Quiet reading should never require an account or surrender personal data. What you bookmark stays strictly on your own device.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="About Wisdomly"
        breadcrumb="About"
        title="Built for moments of quiet clarity."
        description="Wisdomly exists to bring enduring words from great minds into everyday life — thoughtfully composed, calm to read, and free from digital clutter."
      />

      {/* Mission Essay */}
      <section className="py-20 md:py-28 border-b border-ivory-300">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Our Purpose
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
                Why timeless wisdom matters now.
              </h2>
              <div className="space-y-5 text-base md:text-lg text-espresso-600 leading-relaxed">
                <p>
                  Modern life offers endless information but very little room to
                  digest it. In the middle of fast timelines and constant
                  notifications, enduring human wisdom often goes unheard.
                </p>
                <p>
                  Wisdomly was designed to restore a slower, steadier rhythm.
                  Inspired by classic pocket anthologies and literary folios, it
                  delivers one attributed quotation at a time — giving your mind
                  space to notice, reflect, and carry what matters forward.
                </p>
                <p>
                  Published by{" "}
                  <Link
                    href={DEVELOPER_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-espresso-950 font-semibold underline decoration-ivory-500 underline-offset-4 hover:text-brand-600"
                  >
                    K’ ELEGANCE UNI.
                  </Link>{" "}
                  as a subsidiary of <strong>SLEY LTD</strong>, Wisdomly is
                  crafted as an independent, calm reading product on Android.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-3 bg-ivory-200 border border-ivory-300 rounded-lg">
                <div className="relative aspect-[3/4] overflow-hidden rounded">
                  <Image
                    src={EDITORIAL_IMAGES.bookShelf}
                    alt="Curated volumes on a wooden library shelf"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-3 bg-ivory-200 border border-ivory-300 rounded-lg sm:mt-10">
                <div className="relative aspect-[3/4] overflow-hidden rounded">
                  <Image
                    src={EDITORIAL_IMAGES.quietStudy}
                    alt="Warm study space filled with classic books"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-20 md:py-28 bg-ivory-200/65">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium block mb-3">
              Editorial Ethos
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight">
              Four commitments behind every release.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-ivory-400">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="py-8 md:p-8 border-b border-ivory-400 md:odd:border-r md:odd:pl-0 md:even:pr-0 space-y-3"
              >
                <span className="font-mono text-xs text-brand-600 font-semibold">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl font-bold text-espresso-950">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-espresso-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-12 flex flex-wrap gap-6">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
            >
              <span>Meet Leadership &amp; Craft</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
            >
              <span>Explore Sample Quotations</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
