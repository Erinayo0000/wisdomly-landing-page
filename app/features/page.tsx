import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bookmark, Share2, ShieldCheck, WifiOff } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";
import { PhoneFrame } from "@/components/mockup/PhoneFrame";
import { AppScreen } from "@/components/mockup/AppScreen";
import { EDITORIAL_IMAGES, WISDOM_QUOTES } from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Discover Wisdomly's features: daily wisdom, instant quote discovery, local Collected Wisdom bookmarks, offline access, sharing, and privacy-first design.",
};

export default function FeaturesPage() {
  const sampleQuote = WISDOM_QUOTES[4];

  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Product Features"
        breadcrumb="Features"
        title="Built for reflection, never distraction."
        description="Every capability in Wisdomly serves a single purpose: helping you encounter meaningful words, preserve what resonates, and carry timeless insight into your day."
      />

      {/* Chapter I: Discovery & Daily Wisdom */}
      <section className="py-20 md:py-28 border-b border-ivory-300">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Chapter I · Discovery
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
                Daily wisdom and instant discovery in one tap.
              </h2>
              <p className="text-base md:text-lg text-espresso-600 leading-relaxed">
                Whether you open Wisdomly with your morning coffee or during a
                quiet pause in the afternoon, you are greeted directly by a
                composed reading folio — never an onboarding carousel or a noisy
                feed.
              </p>

              <div className="bg-[#F5EEDC] border border-ivory-400 p-6 rounded-md">
                <div className="flex gap-4 items-stretch">
                  <div className="w-[2px] bg-brand-500 shrink-0" />
                  <div>
                    <p className="font-serif italic text-xl text-ink-800 leading-snug mb-3">
                      “{sampleQuote.text}”
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-800 font-semibold">
                      — {sampleQuote.author}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-espresso-950 mb-1">
                    Curated Voices
                  </h3>
                  <p className="text-sm text-espresso-600 leading-relaxed">
                    Thoughtfully selected passages from philosophers, poets,
                    essayists, and historical leaders.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-espresso-950 mb-1">
                    Simple Interface
                  </h3>
                  <p className="text-sm text-espresso-600 leading-relaxed">
                    Warm paper tones, generous spacing, and crisp serif
                    typography tuned for comfortable reading.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <PhoneFrame>
                <AppScreen initialView="folio" interactive />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter II: Save & Share */}
      <section className="py-20 md:py-28 bg-ivory-200/70 border-b border-ivory-300">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 lg:order-2 space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Chapter II · Keep &amp; Share
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
                A personal shelf for words worth keeping.
              </h2>
              <p className="text-base md:text-lg text-espresso-600 leading-relaxed">
                When a sentence stops you in your tracks, tap the bookmark icon
                to store it inside Collected Wisdom — a numbered, private shelf
                on your device. Or share it immediately with someone who needs
                it.
              </p>

              <div className="space-y-4 pt-2 border-t border-ivory-400">
                <div className="flex items-start gap-4 pt-4">
                  <div className="w-10 h-10 rounded-md bg-ivory-100 border border-ivory-300 flex items-center justify-center text-brand-600 shrink-0">
                    <Bookmark size={18} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-espresso-950">
                      Save Favourite Quotes
                    </h3>
                    <p className="text-sm text-espresso-600 leading-relaxed">
                      Build your own indexed shelf of favourite passages and
                      remove entries effortlessly with a swipe.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-2">
                  <div className="w-10 h-10 rounded-md bg-ivory-100 border border-ivory-300 flex items-center justify-center text-brand-600 shrink-0">
                    <Share2 size={18} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-espresso-950">
                      Share Meaningful Words
                    </h3>
                    <p className="text-sm text-espresso-600 leading-relaxed">
                      Every shared quotation carries clean formatting and proper
                      author attribution via your Android share sheet.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <PhoneFrame>
                <AppScreen initialView="library" interactive />
              </PhoneFrame>
              <div className="p-3 bg-ivory-100 border border-ivory-300 rounded-lg hidden sm:block">
                <div className="relative aspect-[3/4] overflow-hidden rounded">
                  <Image
                    src={EDITORIAL_IMAGES.journalWrite}
                    alt="Notebook and pen on warm study desk"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <p className="pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso-500">
                  Private Local Shelf · No Sign-In
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter III: Offline & Privacy */}
      <section className="py-20 md:py-28 bg-ivory-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Chapter III · Solitude &amp; Trust
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
                Offline by nature. Respectful of your privacy.
              </h2>
              <p className="text-base md:text-lg text-espresso-600 leading-relaxed">
                Wisdomly does not require an account, does not ask for your
                email address, and does not rely on remote servers to deliver
                quotations. Everything stays right in your hand.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-ivory-300">
                <div className="space-y-2">
                  <WifiOff size={20} className="text-brand-600" />
                  <h3 className="font-serif text-xl font-bold text-espresso-950">
                    Offline Access
                  </h3>
                  <p className="text-sm text-espresso-600 leading-relaxed">
                    Read on flights, commutes, or quiet retreats without needing
                    Wi-Fi or mobile data.
                  </p>
                </div>

                <div className="space-y-2">
                  <ShieldCheck size={20} className="text-brand-600" />
                  <h3 className="font-serif text-xl font-bold text-espresso-950">
                    Privacy-Conscious Experience
                  </h3>
                  <p className="text-sm text-espresso-600 leading-relaxed">
                    No behavioural analytics, no ad networks, and your saved
                    favourites never leave your device.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
                >
                  <span>Preview Quotations Online</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <PhoneFrame>
                <AppScreen initialView="settings" interactive />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
