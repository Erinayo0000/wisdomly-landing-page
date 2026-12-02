"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Explore", href: "/explore" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-ivory-100/95 backdrop-blur-md border-b border-ivory-300 py-3 shadow-[0_1px_12px_rgba(23,18,14,0.04)]"
          : "bg-ivory-100/80 backdrop-blur-sm border-b border-ivory-300/60 py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 relative overflow-hidden rounded-lg border border-ink-800/15 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/app_logo.svg"
                alt="Wisdomly logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl md:text-2xl font-bold text-espresso-950 tracking-tight">
                Wisdomly
              </span>
              <span className="hidden xl:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-espresso-500">
                Est. 2026
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-[13px] font-medium tracking-wide transition-colors py-1",
                    isActive
                      ? "text-espresso-950 font-semibold"
                      : "text-espresso-600 hover:text-espresso-950"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brand-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Primary Download CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/download"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory-100 bg-ink-800 hover:bg-espresso-950 rounded-md transition-colors border border-ink-800"
            >
              <span>Download App</span>
              <ArrowUpRight size={14} className="text-brand-400" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 text-espresso-950 hover:bg-ivory-200 rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden bg-ivory-100 border-t border-ivory-300 overflow-hidden shadow-xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="container mx-auto px-5 py-6 flex flex-col divide-y divide-ivory-300/70"
            >
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "py-3.5 flex items-center justify-between text-base transition-colors",
                      isActive
                        ? "font-serif font-semibold text-espresso-950"
                        : "text-espresso-700 hover:text-espresso-950"
                    )}
                  >
                    <span>{link.name}</span>
                    <span className="font-mono text-[11px] text-espresso-400">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}

              <div className="pt-5 flex flex-col gap-3">
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-100 bg-ink-800 rounded-md"
                >
                  <span>Download App</span>
                  <ArrowUpRight size={15} className="text-brand-400" />
                </Link>
                <div className="flex items-center justify-center gap-5 pt-2 text-xs text-espresso-500">
                  <Link href="/team" className="hover:text-espresso-950">
                    Our Team
                  </Link>
                  <span>·</span>
                  <Link href="/faq" className="hover:text-espresso-950">
                    FAQ
                  </Link>
                  <span>·</span>
                  <Link href="/contact" className="hover:text-espresso-950">
                    Contact
                  </Link>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


