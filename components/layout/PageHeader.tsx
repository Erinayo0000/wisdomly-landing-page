"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb?: string;
}

export function PageHeader({
  eyebrow = "Wisdomly Editorial",
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-ivory-200/65 border-b border-ivory-300 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-espresso-500 mb-6"
          >
            <Link href="/" className="hover:text-espresso-950 transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-espresso-950">{breadcrumb}</span>
          </nav>
        )}

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-brand-500" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600 font-medium">
              {eyebrow}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-espresso-950 tracking-tight leading-[1.08] mb-6"
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-lg md:text-xl text-espresso-600 leading-relaxed max-w-2xl"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
