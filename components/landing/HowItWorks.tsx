import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discover a quotation.",
    description:
      "Open Wisdomly to step straight into a calm paper folio presenting a hand-picked quotation.",
  },
  {
    step: "02",
    title: "Find words that resonate.",
    description:
      "Tap Turn the Page whenever you wish to read another perspective from philosophers, poets, or leaders.",
  },
  {
    step: "03",
    title: "Save your favourite wisdom.",
    description:
      "Bookmark any quote to store it privately on your device inside your Collected Wisdom shelf.",
  },
  {
    step: "04",
    title: "Share meaningful insights.",
    description:
      "Send a clear, attributed quote to someone who could use encouragement or perspective.",
  },
  {
    step: "05",
    title: "Return whenever you need inspiration.",
    description:
      "Whether online or completely offline, your quiet space for reflection is always one tap away.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-espresso-950 text-ivory-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-espresso-800">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-brand-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-400 font-medium">
                How It Works
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-ivory-100 tracking-tight">
              A quiet ritual in five steps.
            </h2>
          </div>

          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-400 hover:text-brand-300 transition-colors"
          >
            <span>See the Full Walkthrough</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-espresso-800 pt-10">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="py-7 md:py-2 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-5"
            >
              <span className="font-serif italic text-3xl text-brand-400">
                {item.step}
              </span>
              <div>
                <h3 className="font-serif text-xl font-semibold text-ivory-100 mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-espresso-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
