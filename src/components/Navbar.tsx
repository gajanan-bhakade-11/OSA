"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { OctopusScienceLogo } from "./Logo";
import { siteConfig, getWhatsAppUrl } from "@/config/siteConfig";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((l) => l.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();

    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    setActiveSection(href);

    const targetId = href.slice(1);
    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (!el) return;
      const headerOffset = 80;
      const elementTop = el.getBoundingClientRect().top + window.scrollY;
      const targetTop = Math.max(0, elementTop - headerOffset);

      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });
      if (window.location.hash !== href) {
        window.history.replaceState(null, "", href);
      }
    };

    if (wasMobileOpen) {
      // Wait briefly for the mobile drawer collapse so Android browsers don't cancel smooth scroll
      window.setTimeout(scrollToTarget, 120);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#101114]/90 backdrop-blur-xl border-b border-[#303136] shadow-[0_12px_36px_rgba(0,0,0,0.55)] py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          aria-label="Octopus Science Academy Home"
          className="min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7043] rounded-xl"
        >
          <OctopusScienceLogo />
        </a>

        {/* Desktop Center Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#161719]/90 border border-[#303136] px-2 py-1.5 backdrop-blur-md"
        >
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive ? "text-white" : "text-[#A5A7AE] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#292929] border border-[#FF7043]/35"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222222] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] hover:bg-[#292929] transition-all duration-200"
          >
            <MessageCircle className="h-4 w-4 text-[#FF7043]" />
          </a>

          <a
            href="#enquiry"
            onClick={(e) => handleNavClick(e, "#enquiry")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF7043] hover:bg-[#FF5722] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,112,67,0.25)] transition-all duration-200 hover:scale-[1.02]"
          >
            <span>Student Enquiry</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-[#222222] border border-[#303136] touch-manipulation"
          >
            <MessageCircle className="h-4 w-4 text-[#FF7043]" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#222222] border border-[#303136] text-white hover:border-[#FF7043] transition-colors touch-manipulation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-[#161719]/98 backdrop-blur-2xl border-b border-[#303136]"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-1.5 max-h-[80vh] overflow-y-auto">
              {siteConfig.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors touch-manipulation ${
                      isActive
                        ? "bg-[#292929] text-white border border-[#FF7043]/40"
                        : "text-[#A5A7AE] hover:bg-[#222222] hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#FF7043]" />}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#303136] flex flex-col sm:flex-row gap-3">
                <a
                  href="#enquiry"
                  onClick={(e) => handleNavClick(e, "#enquiry")}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF7043] hover:bg-[#FF5722] px-5 py-3 text-sm font-semibold text-white transition-colors touch-manipulation"
                >
                  Student Enquiry <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#222222] border border-[#303136] px-5 py-3 text-sm font-medium text-white touch-manipulation"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF7043]" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
