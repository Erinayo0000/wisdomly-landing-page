"use client";

import { useState } from "react";
import {
  Bookmark,
  SlidersHorizontal,
  Share2,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { WISDOM_QUOTES } from "@/lib/wisdom-data";

interface AppScreenProps {
  initialView?: "folio" | "library" | "settings";
  interactive?: boolean;
}

export function AppScreen({
  initialView = "folio",
  interactive = true,
}: AppScreenProps) {
  const [view, setView] = useState<"folio" | "library" | "settings">(initialView);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>(["q-01", "q-02", "q-05"]);

  const currentQuote = WISDOM_QUOTES[quoteIdx];
  const isSaved = savedIds.includes(currentQuote.id);
  const savedQuotes = WISDOM_QUOTES.filter((q) => savedIds.includes(q.id));

  const handleTurnPage = () => {
    if (!interactive) return;
    setQuoteIdx((prev) => (prev + 1) % WISDOM_QUOTES.length);
  };

  const handleToggleSave = () => {
    if (!interactive) return;
    setSavedIds((prev) =>
      prev.includes(currentQuote.id)
        ? prev.filter((id) => id !== currentQuote.id)
        : [...prev, currentQuote.id]
    );
  };

  if (view === "library") {
    return (
      <div className="flex flex-col h-full bg-[#F5EEDC] text-[#0D1830] font-sans select-none">
        <div className="h-6 shrink-0" />
        <div className="px-4 pt-2 pb-4 border-b border-[#0D1830]/12">
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => interactive && setView("folio")}
              className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#4A5E82] hover:text-[#0D1830]"
            >
              <ArrowLeft size={14} className="text-[#0D1830]" />
              <span>LIBRARY</span>
            </button>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-lg font-bold text-[#F59E0B]">
                {String(savedQuotes.length).padStart(2, "0")}
              </span>
              <span className="text-[9px] font-bold tracking-[0.16em] text-[#4A5E82]">
                {savedQuotes.length === 1 ? "ENTRY" : "ENTRIES"}
              </span>
            </div>
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#0D1830]">
            Collected Wisdom
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#0D1830]/12">
          {savedQuotes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-6 text-center">
              <div className="w-8 h-px bg-[#F59E0B] mb-3" />
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#F59E0B] mb-2">
                AN EMPTY SHELF
              </p>
              <p className="font-serif italic text-sm text-[#0D1830]">
                Bookmark a quote to begin your collection.
              </p>
            </div>
          ) : (
            savedQuotes.map((item, i) => (
              <div key={item.id} className="px-4 py-3.5 flex gap-3 items-start">
                <span className="font-serif text-base font-bold text-[#F59E0B] w-6 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-serif italic text-[13px] leading-snug text-[#0D1830] mb-2">
                    {item.text}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-px bg-[#0D1830]" />
                    <span className="text-[9px] font-bold tracking-[0.16em] uppercase text-[#0D1830]">
                      {item.author}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (view === "settings") {
    return (
      <div className="flex flex-col h-full bg-[#F5EEDC] text-[#0D1830] font-sans select-none">
        <div className="h-6 shrink-0" />
        <div className="px-4 pt-2 pb-4 border-b border-[#0D1830]/12">
          <button
            type="button"
            onClick={() => interactive && setView("folio")}
            className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#4A5E82] hover:text-[#0D1830] mb-2"
          >
            <ArrowLeft size={14} className="text-[#0D1830]" />
            <span>MENU</span>
          </button>
          <h3 className="font-serif text-2xl font-bold text-[#0D1830]">
            Settings
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto text-left">
          <div className="px-4 pt-4 pb-2 flex items-center gap-2">
            <span className="w-3.5 h-px bg-[#F59E0B]" />
            <span className="text-[9px] font-bold tracking-[0.18em] text-[#F59E0B]">
              SECTION I · READ
            </span>
          </div>
          <div className="px-4 py-3 border-b border-[#0D1830]/12 flex gap-3">
            <span className="font-serif italic text-xs font-bold text-[#F59E0B] w-6">
              § 1
            </span>
            <div>
              <p className="font-serif text-sm font-bold text-[#0D1830]">
                About Wisdomly
              </p>
              <p className="text-[11px] text-[#4A5E82] mt-0.5 leading-snug">
                Timeless wisdom in short quotes. A quiet corner of your phone.
              </p>
            </div>
          </div>

          <div className="px-4 pt-4 pb-2 flex items-center gap-2">
            <span className="w-3.5 h-px bg-[#F59E0B]" />
            <span className="text-[9px] font-bold tracking-[0.18em] text-[#F59E0B]">
              SECTION II · LEGAL
            </span>
          </div>
          <div className="px-4 py-3 border-b border-[#0D1830]/12 flex items-start justify-between gap-2">
            <div className="flex gap-3">
              <span className="font-serif italic text-xs font-bold text-[#F59E0B] w-6">
                § 2
              </span>
              <div>
                <p className="font-serif text-sm font-bold text-[#0D1830]">
                  Privacy Policy
                </p>
                <p className="text-[11px] text-[#4A5E82] mt-0.5">
                  Zero tracking. Saved quotes stay on your device.
                </p>
              </div>
            </div>
            <ArrowUpRight size={13} className="text-[#0D1830] shrink-0 mt-1" />
          </div>
          <div className="px-4 py-3 border-b border-[#0D1830]/12 flex items-start justify-between gap-2">
            <div className="flex gap-3">
              <span className="font-serif italic text-xs font-bold text-[#F59E0B] w-6">
                § 3
              </span>
              <div>
                <p className="font-serif text-sm font-bold text-[#0D1830]">
                  Contact
                </p>
                <p className="text-[11px] text-[#4A5E82] mt-0.5">
                  hello@wisdomly.top
                </p>
              </div>
            </div>
            <Mail size={13} className="text-[#0D1830] shrink-0 mt-1" />
          </div>

          <div className="pt-8 pb-4 text-center">
            <div className="w-8 h-px bg-[#F59E0B] mx-auto mb-2" />
            <p className="text-[9px] font-bold tracking-[0.2em] text-[#F59E0B]">
              COLOPHON
            </p>
            <p className="font-serif italic text-base font-bold text-[#0D1830] mt-1">
              Wisdomly
            </p>
            <p className="text-[9px] font-bold tracking-[0.18em] text-[#4A5E82]">
              VERSION 1.0.0
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#F5EEDC] text-[#0D1830] font-sans select-none">
      {/* Top Status Padding */}
      <div className="h-6 shrink-0" />

      {/* Masthead */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-[#0D1830]/12">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
          <span className="text-[11px] font-bold tracking-[0.18em] text-[#0D1830]">
            WISDOMLY
          </span>
          <span className="w-0.5 h-0.5 bg-[#0D1830]/30" />
          <span className="text-[9px] font-bold tracking-[0.16em] text-[#4A5E82]">
            EST. 2026
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => interactive && setView("library")}
            aria-label="Open Collected Wisdom"
            className="p-1.5 text-[#0D1830] hover:text-[#D97706] transition-colors"
          >
            <Bookmark size={15} />
          </button>
          <button
            type="button"
            onClick={() => interactive && setView("settings")}
            aria-label="Open Settings"
            className="p-1.5 text-[#0D1830] hover:text-[#D97706] transition-colors"
          >
            <SlidersHorizontal size={15} />
          </button>
        </div>
      </div>

      {/* Quote Folio */}
      <div className="flex-1 px-5 py-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-5">
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#F59E0B]">
              FOLIO
            </span>
            <span className="w-5 h-px bg-[#F59E0B]" />
            <span className="text-[9px] font-bold tracking-[0.18em] text-[#4A5E82]">
              N°{String(quoteIdx + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#0D1830] mb-5">
            On Reflection
          </h3>

          <div className="flex gap-4 items-stretch">
            <div className="w-[2px] bg-[#F59E0B] shrink-0" />
            <p className="font-serif italic text-[17px] leading-[1.48] text-[#0D1830]">
              “{currentQuote.text}”
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4">
          <span className="w-7 h-px bg-[#0D1830]" />
          <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#0D1830]">
            {currentQuote.author}
          </span>
        </div>
      </div>

      {/* Action Row */}
      <div className="px-4 py-3.5 border-t border-[#0D1830]/12 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => interactive && setView("library")}
            aria-label="Share quote preview"
            className="w-9 h-9 rounded-lg border border-[#0D1830]/20 flex items-center justify-center text-[#0D1830] hover:border-[#0D1830] transition-colors"
          >
            <Share2 size={14} />
          </button>
          <button
            type="button"
            onClick={handleToggleSave}
            aria-label="Toggle bookmark"
            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
              isSaved
                ? "bg-[#0D1830] border-[#0D1830] text-[#F59E0B]"
                : "border-[#0D1830]/20 text-[#0D1830] hover:border-[#0D1830]"
            }`}
          >
            <Bookmark size={14} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleTurnPage}
          className="px-3.5 py-2.5 bg-[#0D1830] text-[#F59E0B] rounded text-[10px] font-bold tracking-[0.18em] uppercase inline-flex items-center gap-2 hover:bg-[#142140] transition-colors"
        >
          <span>Turn the page</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
}
