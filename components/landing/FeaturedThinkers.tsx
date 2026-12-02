import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_THINKERS } from "@/lib/wisdom-data";

export function FeaturedThinkers() {
  return (
    <section className="py-24 md:py-32 bg-ivory-200/65 border-y border-ivory-300">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-ivory-400">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Curated Voices
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight">
              Thinkers across centuries.
            </h2>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 hover:text-brand-600 transition-colors"
          >
            <span>Explore by Thinker</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {FEATURED_THINKERS.map((thinker, idx) => (
            <div
              key={thinker.name}
              className="bg-ivory-100 border border-ivory-300 p-7 rounded-md flex flex-col justify-between gap-6 hover:border-brand-500/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600">
                    {thinker.discipline}
                  </span>
                  <span className="font-mono text-[10px] text-espresso-400">
                    0{idx + 1} · {thinker.era}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-espresso-950 mb-3">
                  {thinker.name}
                </h3>

                <p className="text-sm text-espresso-600 leading-relaxed mb-5">
                  {thinker.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-ivory-300">
                <p className="font-serif italic text-sm text-espresso-800 leading-relaxed">
                  “{thinker.signatureQuote}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
