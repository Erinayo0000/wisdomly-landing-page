import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Globe, Smartphone, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/landing/Footer";
import {
  CONTACT_EMAIL,
  DEVELOPER_STORE_URL,
  PLAY_STORE_URL,
} from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Wisdomly team at hello@wisdomly.top for product support, feedback, or publisher inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Get in Touch"
        breadcrumb="Contact"
        title="We welcome thoughtful correspondence."
        description="Reach our support and editorial team directly by email or prepare a pre-filled message below."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Verified Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border-t border-ivory-300 divide-y divide-ivory-300">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="py-6 flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-md bg-ivory-200 border border-ivory-300 flex items-center justify-center text-brand-600 shrink-0 group-hover:bg-ink-800 group-hover:text-brand-400 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-espresso-500 block mb-1">
                      Direct Email Support
                    </span>
                    <p className="font-serif text-xl font-bold text-espresso-950 group-hover:text-brand-600 transition-colors">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>

                <div className="py-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-ivory-200 border border-ivory-300 flex items-center justify-center text-brand-600 shrink-0">
                    <Globe size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-espresso-500 block mb-1">
                      Official Website
                    </span>
                    <p className="font-serif text-xl font-bold text-espresso-950">
                      https://www.wisdomly.top
                    </p>
                  </div>
                </div>

                <Link
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-6 flex items-start justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-md bg-ivory-200 border border-ivory-300 flex items-center justify-center text-brand-600 shrink-0 group-hover:bg-ink-800 group-hover:text-brand-400 transition-colors">
                      <Smartphone size={18} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-espresso-500 block mb-1">
                        Google Play Listing
                      </span>
                      <p className="font-serif text-xl font-bold text-espresso-950 group-hover:text-brand-600 transition-colors">
                        Wisdomly on Android
                      </p>
                      <p className="text-xs text-espresso-500 mt-0.5">
                        Published by K’ ELEGANCE UNI. (SLEY LTD)
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-espresso-500 mt-1" />
                </Link>
              </div>

              <div className="bg-ivory-200/75 border border-ivory-300 rounded-md p-6 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600 font-semibold block">
                  Publisher Information
                </span>
                <p className="text-sm text-espresso-700 leading-relaxed">
                  Wisdomly is published by{" "}
                  <Link
                    href={DEVELOPER_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ivory-500 underline-offset-4 hover:text-brand-600 font-semibold text-espresso-950"
                  >
                    K’ ELEGANCE UNI.
                  </Link>
                  , a subsidiary of <strong>SLEY LTD</strong>.
                </p>
              </div>
            </div>

            {/* Interactive Frontend Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
