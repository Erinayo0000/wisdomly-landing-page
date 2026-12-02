import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_IMAGES } from "@/lib/wisdom-data";

export function BrandIntro() {
  return (
    <section className="py-24 md:py-32 bg-ivory-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="relative p-3 bg-ivory-200 border border-ivory-300 rounded-lg">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded">
                <Image
                  src={EDITORIAL_IMAGES.openBook}
                  alt="Open book resting in quiet morning light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-espresso-500">
                <span>Editorial Purpose</span>
                <span>Wisdomly · 2026</span>
              </div>
            </div>
          </div>

          {/* Editorial Manifesto */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Why Wisdomly Exists
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.12]">
              A quieter way to keep timeless knowledge close.
            </h2>

            <div className="space-y-5 text-base md:text-lg text-espresso-600 leading-relaxed max-w-2xl">
              <p>
                Most modern feeds are built to rush your attention from one
                headline to the next. Wisdomly was created with the opposite
                conviction: that a single well-chosen sentence can anchor an
                entire day.
              </p>
              <p>
                Bringing together voices from classical philosophy, poetry,
                statesmanship, and literature, Wisdomly turns your phone into a
                composed reading folio. Open it for thirty seconds, sit with an
                idea that sharpens your perspective, save what speaks to you,
                and return to your day.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-ivory-300">
              <div>
                <p className="font-serif text-2xl font-bold text-espresso-950">
                  Zero Noise
                </p>
                <p className="text-xs text-espresso-500 mt-1 leading-relaxed">
                  No infinite scroll, no advertisements, and no algorithmic
                  distractions.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-espresso-950">
                  Offline First
                </p>
                <p className="text-xs text-espresso-500 mt-1 leading-relaxed">
                  Every quotation and saved favourite stays available without
                  connectivity.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-espresso-950">
                  Always Free
                </p>
                <p className="text-xs text-espresso-500 mt-1 leading-relaxed">
                  No sign-up walls or subscriptions blocking timeless insight.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
