import { Hero } from "@/components/landing/Hero";
import { FeaturedWisdom } from "@/components/landing/FeaturedWisdom";
import { BrandIntro } from "@/components/landing/BrandIntro";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { FeaturedThinkers } from "@/components/landing/FeaturedThinkers";
import { AppShowcase } from "@/components/landing/AppShowcase";
import { PricingPreview } from "@/components/landing/PricingPreview";
import { FAQ } from "@/components/landing/FAQ";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <Hero />
      <FeaturedWisdom />
      <BrandIntro />
      <Features />
      <HowItWorks />
      <FeaturedThinkers />
      <AppShowcase />
      <PricingPreview />
      <FAQ />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
