"use client";

import { useMemo, useState } from "react";
import { Search, Copy, Check, Share2, X } from "lucide-react";
import {
  FEATURED_THINKERS,
  PHILOSOPHICAL_TOPICS,
  WISDOM_CATEGORIES,
  WISDOM_QUOTES,
  type WisdomCategory,
  type WisdomQuote,
} from "@/lib/wisdom-data";
import { cn } from "@/lib/utils";

export function ExploreClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<WisdomCategory>("All");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredQuotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WISDOM_QUOTES.filter((quote) => {
      const matchesCategory =
        selectedCategory === "All" || quote.category === selectedCategory;
      const matchesTopic = !selectedTopic || quote.topic === selectedTopic;
      const matchesQuery =
        !q ||
        quote.text.toLowerCase().includes(q) ||
        quote.author.toLowerCase().includes(q) ||
        quote.authorRole.toLowerCase().includes(q) ||
        quote.topic.toLowerCase().includes(q) ||
        quote.category.toLowerCase().includes(q);

      return matchesCategory && matchesTopic && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedTopic]);

  const handleCopy = async (quote: WisdomQuote) => {
    const formatted = `"${quote.text}" — ${quote.author}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(quote.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleShare = async (quote: WisdomQuote) => {
    const text = `"${quote.text}" — ${quote.author}\n\nShared from Wisdomly (wisdomly.top)`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `Wisdom from ${quote.author}`,
          text,
        });
        return;
      } catch {
        // Fallback to copy if share sheet dismissed or unavailable
      }
    }
    await handleCopy(quote);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTopic(null);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedTopic !== null;

  return (
    <div className="space-y-16">
      {/* Search & Filter Controls */}
      <div className="bg-ivory-200/75 border border-ivory-300 rounded-lg p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-espresso-500"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quotations, thinkers, or topics (e.g. Aristotle, courage)..."
              aria-label="Search sample quotations"
              className="w-full pl-11 pr-4 py-3.5 bg-ivory-100 border border-ivory-400 rounded-md text-sm text-espresso-950 placeholder:text-espresso-400 focus:outline-none focus:border-ink-800 transition-colors"
            />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="font-mono text-xs text-espresso-600">
              Showing{" "}
              <strong className="text-espresso-950">
                {filteredQuotes.length}
              </strong>{" "}
              of {WISDOM_QUOTES.length} samples
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                <X size={13} />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="space-y-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-espresso-500 block">
            Categories
          </span>
          <div className="flex flex-wrap gap-2">
            {WISDOM_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-4 py-2 text-xs font-medium rounded-md border transition-colors",
                    active
                      ? "bg-ink-800 text-ivory-100 border-ink-800"
                      : "bg-ivory-100 text-espresso-700 border-ivory-300 hover:border-espresso-600"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Philosophical Topics */}
        <div className="space-y-2.5 pt-2 border-t border-ivory-300">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-espresso-500 block">
            Philosophical Topics
          </span>
          <div className="flex flex-wrap gap-2">
            {PHILOSOPHICAL_TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() =>
                    setSelectedTopic((prev) => (prev === topic ? null : topic))
                  }
                  className={cn(
                    "px-3 py-1.5 text-xs rounded border transition-colors",
                    active
                      ? "bg-brand-500 text-ivory-50 border-brand-500 font-semibold"
                      : "bg-ivory-100/70 text-espresso-600 border-ivory-300 hover:border-brand-500/60"
                  )}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredQuotes.length === 0 ? (
        <div className="py-20 text-center border border-ivory-300 rounded-lg bg-ivory-200/40 px-6">
          <p className="font-serif italic text-2xl text-espresso-950 mb-3">
            No matching passages found.
          </p>
          <p className="text-sm text-espresso-600 mb-6">
            Try clearing your filters or searching for another thinker or theme.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-ink-800 text-ivory-100 rounded-md"
          >
            Reset Exploration Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuotes.map((quote) => {
            const isCopied = copiedId === quote.id;
            return (
              <article
                key={quote.id}
                className="bg-[#F5EEDC] border border-ivory-400 rounded-md p-7 flex flex-col justify-between gap-6 hover:border-brand-500 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-600 font-semibold">
                      {quote.category} · {quote.topic}
                    </span>
                    <span className="font-mono text-[10px] text-espresso-400">
                      {quote.folio}
                    </span>
                  </div>

                  <div className="flex gap-4 items-stretch">
                    <div className="w-[2px] bg-brand-500 shrink-0" />
                    <blockquote className="font-serif italic text-xl text-ink-800 leading-relaxed">
                      “{quote.text}”
                    </blockquote>
                  </div>
                </div>

                <div className="pt-5 border-t border-ink-800/12 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-800 truncate">
                      {quote.author}
                    </p>
                    <p className="text-[11px] text-ink-400 truncate">
                      {quote.authorRole}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(quote)}
                      aria-label={`Copy quote by ${quote.author}`}
                      className="p-2 rounded border border-ink-800/15 text-ink-800 hover:bg-ink-800 hover:text-brand-400 transition-colors"
                    >
                      {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(quote)}
                      aria-label={`Share quote by ${quote.author}`}
                      className="p-2 rounded border border-ink-800/15 text-ink-800 hover:bg-ink-800 hover:text-brand-400 transition-colors"
                    >
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Jump by Thinker */}
      <div className="pt-8 border-t border-ivory-300">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 block mb-2">
              Filter by Thinker
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
              Featured Voices
            </h2>
          </div>
          <p className="text-xs text-espresso-500">
            Select a thinker below to filter matching sample quotations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_THINKERS.map((thinker) => (
            <button
              key={thinker.name}
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedTopic(null);
                setSearchQuery(thinker.name);
                window.scrollTo({ top: 240, behavior: "smooth" });
              }}
              className="text-left p-5 bg-ivory-200/60 hover:bg-ivory-200 border border-ivory-300 rounded-md transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-serif text-lg font-bold text-espresso-950">
                  {thinker.name}
                </span>
                <span className="font-mono text-[10px] text-espresso-500">
                  {thinker.era}
                </span>
              </div>
              <p className="text-xs text-brand-600 font-medium mb-2">
                {thinker.discipline}
              </p>
              <p className="text-xs text-espresso-600 line-clamp-2">
                {thinker.summary}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
