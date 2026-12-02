import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WISDOM_QUOTES } from "@/lib/wisdom-data";

export function FeaturedWisdom() {
  const centerpiece = WISDOM_QUOTES[2]; // Goethe
  const trio = [WISDOM_QUOTES[0], WISDOM_QUOTES[1], WISDOM_QUOTES[6]]; // Aristotle, Cicero, Maya Angelou

  return (
    <section className="py-20 md:py-28 bg-ivory-200/75 border-y border-ivory-300">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-ivory-400">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Featured Wisdom
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight">
              Words built to endure.
            </h2>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 hover:text-brand-600 transition-colors"
          >
            <span>Browse Full Collection</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Centerpiece Editorial Quote */}
        <div className="py-12 md:py-16 border-b border-ivory-400 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-espresso-500 block mb-2">
              {centerpiece.folio} · {centerpiece.category}
            </span>
            <p className="text-sm text-espresso-600 leading-relaxed">
              Selected from the Wisdomly library for clarity of thought and
              practical reflection.
            </p>
          </div>

          <div className="lg:col-span-9 flex gap-6 items-stretch">
            <div className="w-[3px] bg-brand-500 shrink-0" />
            <div>
              <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-espresso-950 leading-[1.3] mb-5">
                “{centerpiece.text}”
              </blockquote>
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-8 h-px bg-espresso-950" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-espresso-950">
                  {centerpiece.author}
                </span>
                <span className="text-xs text-espresso-500">
                  — {centerpiece.authorRole}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ivory-400 pt-10">
          {trio.map((item, index) => (
            <article
              key={item.id}
              className={`py-6 md:py-2 ${
                index === 0
                  ? "md:pr-8"
                  : index === 1
                  ? "md:px-8"
                  : "md:pl-8"
              } flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600">
                    {item.topic}
                  </span>
                  <span className="font-mono text-[10px] text-espresso-400">
                    {item.folio}
                  </span>
                </div>
                <blockquote className="font-serif italic text-xl text-espresso-950 leading-relaxed mb-6">
                  “{item.text}”
                </blockquote>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <span className="w-4 h-px bg-espresso-950" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-espresso-950">
                  {item.author}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
