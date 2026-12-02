import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowUpRight, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { StoreButtons } from "@/components/landing/StoreButtons";
import { PhoneFrame } from "@/components/mockup/PhoneFrame";
import { AppScreen } from "@/components/mockup/AppScreen";
import { Footer } from "@/components/landing/Footer";
import {
  DEVELOPER_STORE_URL,
  PLAY_STORE_URL,
} from "@/lib/wisdom-data";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download Wisdomly free on Android via Google Play (com.wisdomly.org). iOS App Store edition coming soon.",
};

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-ivory-100 text-espresso-950">
      <PageHeader
        eyebrow="Get the App"
        breadcrumb="Download"
        title="Carry timeless wisdom in your pocket."
        description="Wisdomly is available free on Android via Google Play, with an iOS edition on the way."
      />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                  Official Distribution
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
                  Download Wisdomly for Android.
                </h2>
                <p className="text-base md:text-lg text-espresso-600 leading-relaxed max-w-xl">
                  Install directly from the official Google Play Store listing
                  published by{" "}
                  <Link
                    href={DEVELOPER_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ivory-500 underline-offset-4 hover:text-brand-600 font-medium text-espresso-950"
                  >
                    K’ ELEGANCE UNI.
                  </Link>{" "}
                  under parent company SLEY LTD.
                </p>
              </div>

              <StoreButtons size="large" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-ivory-300">
                {[
                  "Free download — no in-app paywalls",
                  "No advertisements or pop-ups",
                  "Works 100% offline once installed",
                  "No registration or account needed",
                  "Save favourites locally on-device",
                  "Clean sharing with attribution",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 text-sm text-espresso-700"
                  >
                    <Check size={16} className="text-brand-600 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="bg-ivory-200/75 border border-ivory-300 rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <Smartphone size={20} className="text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-serif text-lg font-bold text-espresso-950">
                      Package ID: com.wisdomly.org
                    </p>
                    <p className="text-xs text-espresso-600">
                      Official Android listing on Google Play Store · Version 1.0.0
                    </p>
                  </div>
                </div>
                <Link
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 hover:text-brand-600 shrink-0"
                >
                  <span>Open Play Store</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <PhoneFrame>
                <AppScreen initialView="folio" interactive />
              </PhoneFrame>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-500 text-center">
                Tap “Turn the Page” inside the preview
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
