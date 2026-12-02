"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, RotateCw } from "lucide-react";
import { EDITORIAL_IMAGES, WISDOM_QUOTES } from "@/lib/wisdom-data";

export function Hero() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const current = WISDOM_QUOTES[quoteIndex];

  const nextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % 6);
  };

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-ivory-100 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Digital Wisdom Companion · Est. 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-bold text-espresso-950 tracking-[-0.02em] leading-[1.04]"
            >
              Timeless wisdom.
              <br />
              <span className="italic font-medium text-brand-600">
                One quote at a time.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-lg md:text-xl text-espresso-600 leading-relaxed max-w-xl"
            >
              Discover meaningful words from great thinkers, find inspiration in
              everyday moments and keep the wisdom that speaks to you.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-100 bg-ink-800 hover:bg-espresso-950 rounded-md transition-colors"
              >
                <span>Explore Wisdom</span>
                <ArrowRight size={15} className="text-brand-400" />
              </Link>

              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 rounded-md transition-colors"
              >
                <span>Download the App</span>
                <ArrowUpRight size={15} className="text-brand-600" />
              </Link>
            </motion.div>

            {/* Editorial Metadata Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="pt-6 border-t border-ivory-300 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-espresso-600"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>Free on Google Play</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>100% Offline Library</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>No Accounts · No Ads</span>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative border border-ivory-400 bg-ivory-200 p-3 rounded-lg shadow-[0_24px_60px_-20px_rgba(23,18,14,0.14)]">
              {/* Background Editorial Photograph */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded">
                <Image
                  src={EDITORIAL_IMAGES.libraryHero}
                  alt="Quiet classical library shelves representing timeless wisdom"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-espresso-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-ivory-100">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    Curated Folio
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-300">
                    {current.folio}
                  </span>
                </div>
              </div>

              {/* Paper Quote Folio Card matching the Android App */}
              <div className="mt-3 bg-[#F5EEDC] border border-ivory-400 rounded p-6 sm:p-8 text-ink-800">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                    {current.topic}
                  </span>
                  <button
                    type="button"
                    onClick={nextQuote}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-400 hover:text-ink-800 transition-colors"
                  >
                    <RotateCw size={12} />
                    <span>Next Quote</span>
                  </button>
                </div>

                <div className="flex gap-4 items-stretch min-h-[112px]">
                  <div className="w-[2px] bg-brand-500 shrink-0" />
                  <p className="font-serif italic text-xl sm:text-2xl leading-snug text-ink-800">
                    “{current.text}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-ink-800/12 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-px bg-ink-800" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-800">
                        {current.author}
                      </p>
                      <p className="text-[11px] text-ink-400">
                        {current.authorRole}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/explore"
                    className="text-xs font-semibold text-brand-600 hover:text-brand-700 shrink-0"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
