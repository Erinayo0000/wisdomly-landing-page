import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, Compass, Mail, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Find guides, frequently asked questions, and direct support for Wisdomly.",
};

const HELP_ROUTES = [
  {
    icon: Compass,
    title: "How Wisdomly Works",
    description:
      "Walk through discovering quotations, saving favourites locally, and sharing with attribution.",
    href: "/how-it-works",
    cta: "Read Walkthrough",
  },
  {
    icon: HelpCircle,
    title: "Frequently Asked Questions",
    description:
      "Answers covering offline reading, privacy, Google Play availability, and zero-account design.",
    href: "/faq",
    cta: "Browse FAQs",
  },
  {
    icon: Mail,
    title: "Contact Support",
    description:
      "Need direct assistance or want to share feedback? Write to hello@wisdomly.top.",
    href: "/contact",
    cta: "Contact Team",
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Support"
        breadcrumb="Help Center"
        title="How can we help?"
        description="Explore guides, common questions, or reach our team directly."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HELP_ROUTES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-ivory-50 border border-ivory-300 hover:border-brand-500 rounded-md p-8 flex flex-col justify-between gap-6 transition-colors group"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-md bg-ivory-200 border border-ivory-300 flex items-center justify-center text-brand-600 group-hover:bg-ink-800 group-hover:text-brand-400 transition-colors">
                      <Icon size={18} />
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-espresso-950">
                      {item.title}
                    </h2>
                    <p className="text-sm text-espresso-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 group-hover:text-brand-600">
                    <span>{item.cta}</span>
                    <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
