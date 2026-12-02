import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Footer } from "@/components/landing/Footer";
import { CONTACT_EMAIL, DEVELOPER_STORE_URL } from "@/lib/wisdom-data";

export function PrivacyContent() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Legal Documentation"
        breadcrumb="Privacy Policy"
        title="Privacy Policy"
        description="Effective Date: February 7, 2026 · Updated December 2026"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-ivory-50 border border-ivory-300 rounded-lg p-8 md:p-14 space-y-12">
            <p className="font-serif text-xl md:text-2xl text-espresso-800 leading-relaxed border-b border-ivory-300 pb-10">
              Wisdomly (“we,” “our,” or “us”) is published by{" "}
              <Link
                href={DEVELOPER_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ivory-500 underline-offset-4 hover:text-brand-600 font-semibold"
              >
                K’ ELEGANCE UNI.
              </Link>{" "}
              under parent company <strong>SLEY LTD</strong>. This policy
              explains accurately how the Wisdomly Android application and this
              informational website handle information.
            </p>

            <div className="space-y-10 divide-y divide-ivory-300">
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 01
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  The Wisdomly Android Application
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  The Wisdomly Android app is designed as a standalone,
                  offline-first quotation reader. It does not require user
                  registration, login credentials, or personal profiles, and it
                  contains no advertising SDKs or behavioural analytics
                  trackers.
                </p>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  When you bookmark a quotation inside the app, that selection
                  is saved locally on your own device using standard Android
                  local storage (SharedPreferences). We do not transmit your
                  bookmarks or reading history to our servers.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 02
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Sharing &amp; External Actions
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  If you tap the Share button in the Android app or on this
                  website, your device’s native sharing sheet opens so you can
                  send the quotation to an app of your choice. Any message you
                  choose to share is handled by that destination app under its
                  own privacy terms.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 03
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  The Wisdomly Website (wisdomly.top)
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  This website is a static marketing and information platform.
                  We do not run user accounts, login systems, advertising
                  pixels, or third-party behavioural tracking scripts on
                  wisdomly.top. The contact page validates inputs locally in
                  your browser and prepares a draft for your own email app
                  without transmitting form fields to a backend database.
                </p>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  Like any public website, standard infrastructure and CDN
                  hosting providers (such as Vercel) may temporarily process
                  basic technical connection metadata (for example, IP address
                  and requested URL) in server logs to deliver pages securely
                  and reliably. When you follow external links (such as Google
                  Play), their respective privacy policies apply.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 04
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Correspondence by Email
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  If you email us directly at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-brand-600 font-semibold hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  , we receive your email address and the contents of your
                  message solely for the purpose of responding to your inquiry
                  or support request.
                </p>
              </div>

              <div className="pt-10 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
                  Section 05
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
                  Questions &amp; Contact
                </h2>
                <p className="text-sm md:text-base text-espresso-700 leading-relaxed">
                  If you have questions regarding this Privacy Policy, please
                  contact us at{" "}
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
