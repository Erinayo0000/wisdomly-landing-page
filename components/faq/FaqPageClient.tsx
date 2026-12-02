"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_GROUPS = [
  {
    category: "Getting Started",
    items: [
      {
        q: "What is Wisdomly?",
        a: "Wisdomly is a calm, ad-free quotation companion for Android that helps you discover timeless words from philosophers, poets, writers, and historical thinkers — one quote at a time.",
      },
      {
        q: "Do I need to create an account or sign in?",
        a: "No. Wisdomly does not have user accounts, registrations, or sign-in walls. Open the application and start reading right away.",
      },
      {
        q: "Is Wisdomly free to use?",
        a: "Yes. Wisdomly is completely free to download and use on Google Play, with zero advertisements and no active paid subscriptions.",
      },
    ],
  },
  {
    category: "Reading, Saving & Sharing",
    items: [
      {
        q: "How do I save a quote I like?",
        a: "Tap the bookmark icon below any quotation to add it to your Collected Wisdom shelf. You can revisit your saved quotes anytime or remove an entry with a swipe.",
      },
      {
        q: "Can I share quotes with friends?",
        a: "Yes. Tap the share icon to send any quotation — formatted cleanly with its author attribution — through your phone’s native share menu.",
      },
      {
        q: "Does Wisdomly summarise full books?",
        a: "No. Wisdomly is dedicated specifically to curated quotations and reflective passages, not book summaries.",
      },
    ],
  },
  {
    category: "Offline Access & Availability",
    items: [
      {
        q: "Does Wisdomly work without an internet connection?",
        a: "Yes. All quotations and your saved Collected Wisdom bookmarks live locally on your device, so the Android app works fully offline.",
      },
      {
        q: "Where can I download Wisdomly?",
        a: "Wisdomly is available now on Google Play for Android devices (package com.wisdomly.org). An Apple App Store edition is currently marked Coming Soon.",
      },
    ],
  },
  {
    category: "Privacy & Publisher",
    items: [
      {
        q: "Does the Wisdomly app track my reading or collect personal data?",
        a: "No. The Android app stores your saved bookmarks solely on your own device and does not collect personal profiles, analytics, or advertising identifiers.",
      },
      {
        q: "Who publishes Wisdomly?",
        a: "Wisdomly is published by K’ ELEGANCE UNI., a subsidiary of SLEY LTD. You can contact our team at hello@wisdomly.top.",
      },
    ],
  },
];

export function FaqPageClient() {
  return (
    <div className="space-y-14">
      {FAQ_GROUPS.map((group, groupIdx) => (
        <div
          key={group.category}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-ivory-300 last:border-b-0 last:pb-0"
        >
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 font-semibold">
              Section 0{groupIdx + 1}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950">
              {group.category}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion
              type="single"
              collapsible
              className="w-full border-t border-ivory-300"
            >
              {group.items.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`${groupIdx}-${idx}`}
                  className="border-b border-ivory-300"
                >
                  <AccordionTrigger className="font-serif text-lg md:text-xl font-semibold text-espresso-950 hover:text-brand-600 py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-base text-espresso-600 leading-relaxed pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      ))}
    </div>
  );
}
