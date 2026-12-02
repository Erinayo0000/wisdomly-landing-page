"use client";

import { useState } from "react";
import { PhoneFrame } from "@/components/mockup/PhoneFrame";
import { AppScreen } from "@/components/mockup/AppScreen";
import { StoreButtons } from "@/components/landing/StoreButtons";
import { cn } from "@/lib/utils";

const SCREENS: {
  id: "folio" | "library" | "settings";
  label: string;
  caption: string;
}[] = [
  {
    id: "folio",
    label: "Folio Reader",
    caption:
      "Turn the page one quotation at a time on a warm paper canvas with clear author attribution.",
  },
  {
    id: "library",
    label: "Collected Wisdom",
    caption:
      "Bookmark quotations you want to keep; your saved entries are stored locally in a numbered shelf.",
  },
  {
    id: "settings",
    label: "Settings & Colophon",
    caption:
      "Transparent app details, direct privacy policy access, and simple support contact — nothing hidden.",
  },
];

export function AppShowcase() {
  const [activeView, setActiveView] = useState<"folio" | "library" | "settings">(
    "folio"
  );

  return (
    <section className="py-24 md:py-32 bg-ivory-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive Android App Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <PhoneFrame>
              <AppScreen key={activeView} initialView={activeView} interactive />
            </PhoneFrame>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-espresso-500 text-center">
              Interactive Preview · Tap “Turn the Page” or Bookmark
            </p>
          </div>

          {/* Showcase Details */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                The Android Application
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
              Crafted like a pocket book you carry everywhere.
            </h2>

            <p className="text-base md:text-lg text-espresso-600 leading-relaxed max-w-2xl">
              The Wisdomly Android app pairs warm paper tones with Playfair
              Display typography so reading feels restorative rather than
              mechanical. Switch between views below to inspect the actual
              interface.
            </p>

            {/* Screen Switcher */}
            <div className="border-t border-ivory-300 divide-y divide-ivory-300">
              {SCREENS.map((item, idx) => {
                const isSelected = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveView(item.id)}
                    className={cn(
                      "w-full text-left py-5 px-4 transition-colors flex items-start gap-5",
                      isSelected
                        ? "bg-ivory-200/85"
                        : "hover:bg-ivory-200/40"
                    )}
                  >
                    <span className="font-mono text-xs text-brand-600 pt-1">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-serif text-xl font-bold text-espresso-950">
                        {item.label}
                      </p>
                      <p className="text-sm text-espresso-600 mt-1 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <StoreButtons size="large" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
