"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const HOMEPAGE_FAQS = [
  {
    question: "Do I need to create an account to use Wisdomly?",
    answer:
      "No. Wisdomly requires no sign-up, login, or personal profile. Open the app after downloading and begin reading immediately.",
  },
  {
    question: "Is Wisdomly free to download and use?",
    answer:
      "Yes. Wisdomly is completely free on Google Play with no advertisements and no active paid subscriptions.",
  },
  {
    question: "Does Wisdomly work offline?",
    answer:
      "Yes. The quotation collection and your saved Collected Wisdom favourites are stored directly on your device, so the app works reliably offline.",
  },
  {
    question: "How do I save and share my favourite quotes?",
    answer:
      "Tap the bookmark icon below any quotation to add it to your Collected Wisdom shelf, or tap the share icon to send the quote and its author attribution through your device share sheet.",
  },
  {
    question: "How does Wisdomly handle privacy?",
    answer:
      "The Wisdomly Android app does not collect personal data, require accounts, or track your reading activity. Saved favourites remain locally on your device.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-ivory-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-brand-500" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
                Common Questions
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl font-bold text-espresso-950 tracking-tight leading-[1.1]">
              Answers, clearly stated.
            </h2>

            <p className="text-base text-espresso-600 leading-relaxed">
              Everything you might want to know about reading offline, saving
              quotations, sharing, and privacy.
            </p>

            <div className="pt-2">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso-950 border-b border-espresso-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors"
              >
                <span>View All FAQs</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion
              type="single"
              collapsible
              className="w-full border-t border-ivory-300"
            >
              {HOMEPAGE_FAQS.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="border-b border-ivory-300"
                >
                  <AccordionTrigger className="font-serif text-lg md:text-xl font-semibold text-espresso-950 hover:text-brand-600 py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-base text-espresso-600 leading-relaxed pb-6 pr-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
