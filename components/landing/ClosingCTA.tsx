import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreButtons } from "@/components/landing/StoreButtons";

export function ClosingCTA() {
  return (
    <section className="py-24 md:py-32 bg-ink-800 text-ivory-100 border-t border-ink-700">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-brand-400" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-400">
              Begin Reading Today
            </span>
            <span className="w-8 h-px bg-brand-400" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-ivory-100">
            Keep a quieter corner of{" "}
            <span className="italic font-medium text-brand-400">
              timeless thought
            </span>{" "}
            within reach.
          </h2>

          <p className="text-base md:text-xl text-ink-200 max-w-2xl mx-auto leading-relaxed">
            Discover meaningful quotations, save the passages worth returning
            to, and share wisdom that lasts — completely free and offline-ready
            on Android.
          </p>

          <div className="flex flex-col items-center gap-6 pt-2">
            <StoreButtons size="large" theme="dark" />
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-200 hover:text-brand-400 transition-colors"
            >
              <span>Or Explore Sample Quotations Online</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
