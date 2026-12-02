import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowUpRight, BookOpen, PenTool, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";
import {
  CONTACT_EMAIL,
  DEVELOPER_STORE_URL,
  EDITORIAL_IMAGES,
} from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Leadership, editorial thinking, and product stewardship behind Wisdomly — published by K’ ELEGANCE UNI. under parent company SLEY LTD.",
};

const DISCIPLINES = [
  {
    icon: BookOpen,
    code: "01",
    title: "Editorial Curation",
    description:
      "Every quotation included in Wisdomly is selected for timeless clarity, philosophical depth, and faithful attribution to its author.",
  },
  {
    icon: PenTool,
    code: "02",
    title: "Calm Product Design",
    description:
      "Our design direction draws from classical print folios — warm paper palettes, balanced margins, and expressive serif typography free of clutter.",
  },
  {
    icon: ShieldCheck,
    code: "03",
    title: "Privacy-First Craft",
    description:
      "Built as a lightweight, offline-first Android application where saved quotations stay locally on your device without accounts or trackers.",
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Leadership & Craft"
        breadcrumb="Our Team"
        title="The stewardship behind Wisdomly."
        description="Wisdomly is published by K’ ELEGANCE UNI., a subsidiary of SLEY LTD, guided by a commitment to calm, thoughtful digital craft."
      />

      {/* Leadership & Corporate Stewardship */}
      <section className="py-20 md:py-28 border-b border-ivory-300">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                  Verified Leadership &amp; Publisher
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
                  Stewarding a quieter kind of software.
                </h2>
                <p className="text-base md:text-lg text-espresso-600 leading-relaxed max-w-2xl">
                  Rather than chasing engagement metrics or intrusive ad
                  models, Wisdomly is built around a straightforward standard:
                  respect the reader’s attention, preserve the integrity of
                  timeless words, and keep the product accessible.
                </p>
              </div>

              {/* Verified Leadership & Entity Ledger */}
              <div className="border-t border-ivory-300 divide-y divide-ivory-300">
                <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600 block mb-1">
                      Chief Executive Officer
                    </span>
                    <p className="font-serif text-2xl font-bold text-espresso-950">
                      Sean Mike
                    </p>
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-espresso-500">
                    Executive Leadership
                  </span>
                </div>

                <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600 block mb-1">
                      App Publisher
                    </span>
                    <Link
                      href={DEVELOPER_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-serif text-2xl font-bold text-espresso-950 hover:text-brand-600 transition-colors"
                    >
                      <span>K’ ELEGANCE UNI.</span>
                      <ArrowUpRight size={18} className="text-brand-600" />
                    </Link>
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-espresso-500">
                    Google Play Developer
                  </span>
                </div>

                <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600 block mb-1">
                      Parent Company
                    </span>
                    <p className="font-serif text-2xl font-bold text-espresso-950">
                      SLEY LTD
                    </p>
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.14em] text-espresso-500">
                    Corporate Parent · Est. 2026
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-3 bg-ivory-200 border border-ivory-300 rounded-lg">
                <div className="relative aspect-[4/5] overflow-hidden rounded">
                  <Image
                    src={EDITORIAL_IMAGES.readingTable}
                    alt="Books stacked calmly on a warm reading table"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-espresso-500">
                  <span>K’ ELEGANCE UNI.</span>
                  <span>SLEY LTD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines Behind the Product */}
      <section className="py-20 md:py-28 bg-ivory-200/65">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium block mb-3">
              How We Work
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso-950 tracking-tight">
              The disciplines shaping Wisdomly.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="bg-ivory-100 border border-ivory-300 rounded-md p-8 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-brand-600 font-semibold">
                      {item.code}
                    </span>
                    <Icon size={20} className="text-espresso-800" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-espresso-950">
                    {item.title}
                  </h3>
                  <p className="text-sm text-espresso-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Direct Contact Card */}
          <div className="mt-16 bg-ivory-100 border border-ivory-300 rounded-lg p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                Reach our team directly.
              </h3>
              <p className="text-sm md:text-base text-espresso-600">
                For press inquiries, publisher questions, or product feedback,
                write to us anytime at{" "}
                <span className="font-semibold text-espresso-950">
                  {CONTACT_EMAIL}
                </span>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 hover:bg-espresso-950 rounded-md transition-colors"
              >
                <Mail size={15} className="text-brand-400" />
                <span>Email Leadership</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] border border-ivory-400 text-espresso-950 hover:bg-ivory-200 rounded-md transition-colors"
              >
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
