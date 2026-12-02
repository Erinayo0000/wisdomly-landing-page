import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ExploreClient } from "@/components/explore/ExploreClient";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Explore Wisdom",
  description:
    "Search and filter curated quotations across philosophy, courage, purpose, resilience, and reflection from timeless thinkers.",
};

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Public Anthology"
        breadcrumb="Explore Wisdom"
        title="Explore timeless quotations."
        description="Search our sample collection by philosopher, poet, category, or philosophical theme. Download the Android app for the full offline reading experience."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <ExploreClient />
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
