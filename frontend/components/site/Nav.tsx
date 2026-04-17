"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LiquidHoverButton } from "@/components/site/LiquidHoverButton";
import { Menu, X, Shield } from "lucide-react";

// Simple utility to join class names
function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const links = [
    { label: "Home", href: "/" },
    { label: "Tour", href: "/tour" },
    { label: "DPDP 2023", href: "/dpdp" },
    { label: "Checklist", href: "/checklist" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
  ];

  if (pathname === "/book-demo") return null;

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 md:top-6",
          scrolled || mobileMenuOpen
            ? "top-0 md:top-4" // stick to top on scroll or mobile open
            : "md:top-6"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "relative flex items-center justify-between transition-all duration-300 backdrop-blur-xl border border-white/10 shadow-2xl",
              // Floating Island Shape on Desktop
              "md:rounded-full md:px-6 md:py-3",
              // Full width on mobile or scrolled
              scrolled || mobileMenuOpen
                ? "bg-[#020617]/95 rounded-none border-x-0 border-t-0 py-4 px-4"
                : "bg-slate-900/90 py-4 px-4 rounded-b-2xl md:bg-slate-900/95"
            )}
          >
            {/* Logo */}
            <div className="flex shrink-0 items-center gap-2">
              <Link href="/" className="flex items-center gap-2 group">
                {/* Custom T-shape Logo */}
                <motion.div
                  className="relative h-8 w-8"
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  animate={{
                    y: [-4, 4, -4]
                  }}
                  transition={{
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    scale: { type: "spring", stiffness: 300, damping: 10 },
                    rotate: { type: "spring", stiffness: 300, damping: 10 }
                  }}
                >
                  <img src="/logo.png" alt="Transversal Logo" className="h-full w-full object-contain" />
                </motion.div>
                <motion.div
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.05, x: 5 }}
                >
                  <span className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#3b82f6]">
                    Transvers
                  </span>
                  <span className="text-xl font-bold tracking-tight text-[#3b82f6] transition-colors duration-300 group-hover:text-white">
                    al
                  </span>
                </motion.div>
              </Link>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex md:items-center md:gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "navlink text-sm font-medium transition-colors hover:text-white",
                    pathname === link.href ? "text-white active" : "text-slate-400"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex md:items-center md:gap-4">
              <LiquidHoverButton
                href="/book-demo"
                className="shadow-lg shadow-indigo-500/25 hover:shadow-2xl hover:shadow-blue-500/20 px-5 py-2 text-sm"
              >
                Book a Demo
              </LiquidHoverButton>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-white/10 hover:text-white focus:outline-none"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-sm transition-all duration-300 md:hidden",
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
      >
        <div className="fixed inset-x-0 top-[72px] p-4">
          <div className="space-y-1 rounded-2xl bg-slate-900/50 border border-white/10 p-4 shadow-xl backdrop-blur-md">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block rounded-lg px-3 py-3 text-base font-medium transition-colors",
                  pathname === link.href
                    ? "bg-indigo-500/10 text-indigo-300"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 grid gap-2 border-t border-white/5 pt-4">
              <Link
                href="/book-demo"
                className="flex w-full items-center justify-center rounded-full hover:rounded-none bg-indigo-600 hover:bg-white hover:text-blue-600 px-4 py-2.5 text-base font-bold uppercase tracking-wide hover:font-mono hover:font-extrabold text-white shadow-lg shadow-indigo-500/25 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
