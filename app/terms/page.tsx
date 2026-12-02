import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Footer } from "@/components/landing/Footer";
import { CONTACT_EMAIL, DEVELOPER_STORE_URL } from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing your use of the Wisdomly Android application and website.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Legal Documentation"
        breadcrumb="Terms and Conditions"
        title="Terms and Conditions"
        description="Effective Date: February 7, 2026 · Updated December 2026"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-ivory-50 border border-ivory-300 rounded-lg p-8 md:p-14 space-y-12">
            <p className="font-serif text-xl md:text-2xl text-espresso-800 leading-relaxed border-b border-ivory-300 pb-10">
              These Terms and Conditions govern your access to and use of the
              Wisdomly website (wisdomly.top) and the Wisdomly mobile
              application published by{" "}
              <Link
                href={DEVELOPER_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ivory-500 underline-offset-4 hover:text-brand-600 font-semibold"
              >
                K’ ELEGANCE UNI.
              </Link>{" "}
              (a subsidiary of <strong>SLEY LTD</strong>).
            </p>

            <div className="space-y-10 divide-y divide-ivory-300">
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 01
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Acceptance of Terms
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  By accessing wisdomly.top or downloading and using the
                  Wisdomly application, you agree to these Terms and Conditions.
                  If you do not agree with any part of these terms, please
                  discontinue use of the website and application.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 02
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Permitted Personal Use
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  Wisdomly is provided free of charge for personal,
                  non-commercial reading and reflection. You are welcome to
                  share individual quotations from the app or website with
                  friends and readers, provided original author attributions
                  are preserved and you do not claim ownership of the Wisdomly
                  software, brand, or editorial design.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 03
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Editorial &amp; Informational Disclaimer
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  Quotations and editorial commentary presented in Wisdomly are
                  curated for general cultural, educational, and inspirational
                  reading only. They do not constitute medical, psychological,
                  legal, or financial advice.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 04
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Intellectual Property &amp; Attributions
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  The Wisdomly name, logo, editorial layout, and original
                  website copy belong to K’ ELEGANCE UNI. / SLEY LTD. Historical
                  quotations are attributed to their respective authors.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 05
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Contact Information
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  For any questions or notices regarding these Terms and
                  Conditions, please contact us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-brand-600 font-semibold hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
