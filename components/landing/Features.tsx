import Link from "next/link";
import {
  Sun,
  Compass,
  Bookmark,
  Share2,
  Feather,
  WifiOff,
  Layout,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const FEATURES_LIST = [
  {
    number: "01",
    icon: Sun,
    title: "Daily Wisdom",
    description:
      "Begin each morning or quiet break with a single, considered thought worth sitting with.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Instant Quote Discovery",
    description:
      "Turn the page with one tap to uncover timeless reflections across philosophy, literature, and life.",
  },
  {
    number: "03",
    icon: Bookmark,
    title: "Save Favourite Quotes",
    description:
      "Keep the passages that resonate in your personal Collected Wisdom shelf for whenever you want to revisit them.",
  },
  {
    number: "04",
    icon: Share2,
    title: "Share Meaningful Words",
    description:
      "Pass along a clear, properly attributed quotation to a friend, student, or colleague in a single tap.",
  },
  {
    number: "05",
    icon: Feather,
    title: "Curated Voices",
    description:
      "Words drawn from philosophers, poets, writers, and historical thinkers — chosen for substance over noise.",
  },
  {
    number: "06",
    icon: WifiOff,
    title: "Offline Access",
    description:
      "The entire quotation library and your saved favourites live directly on your device, ready without signal.",
  },
  {
    number: "07",
    icon: Layout,
    title: "Simple Interface",
    description:
      "An editorial reading canvas free of pop-ups, social feeds, or cluttered menus — keeping focus on the words.",
  },
  {
    number: "08",
    icon: ShieldCheck,
    title: "Privacy-Conscious Experience",
    description:
      "No user accounts, no sign-ups, no behavioural tracking, and no intrusive ads interrupting your reflection.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32 bg-ivory-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Product Capabilities
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
              Thoughtfully restrained by design.
            </h2>

            <p className="text-base text-espresso-600 leading-relaxed">
              Wisdomly removes everything that competes for your attention so
              meaningful ideas have room to breathe. Every feature exists to
              help you discover, save, and share timeless words.
            </p>

            <div className="pt-2">
              <Link
                href="/features"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
              >
                <span>Explore All Features</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Ruled Editorial Index */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-ivory-300">
            {FEATURES_LIST.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="py-8 sm:px-6 border-b border-ivory-300 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0 flex flex-col justify-between gap-4 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-brand-600 font-medium">
                      {item.number}
                    </span>
                    <div className="w-9 h-9 rounded-md bg-ivory-200 border border-ivory-300 flex items-center justify-center text-espresso-800 group-hover:bg-ink-800 group-hover:text-brand-400 transition-colors">
                      <Icon size={17} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-bold text-espresso-950 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-espresso-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
