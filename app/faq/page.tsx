import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqPageClient } from "@/components/faq/FaqPageClient";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Wisdomly: offline access, saving favourite quotes, sharing, privacy, and Google Play availability.",
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Help & Answers"
        breadcrumb="FAQ"
        title="Frequently asked questions."
        description="Clear answers on how Wisdomly works, offline reading, privacy, and platform availability."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <FaqPageClient />

          <div className="mt-16 bg-ivory-200 border border-ivory-300 rounded-md p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-espresso-950 mb-1">
                Still have a question?
              </h3>
              <p className="text-sm text-espresso-600">
                Our team is happy to help with feedback, support, or press
                inquiries.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md shrink-0 transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight size={14} className="text-brand-400" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
