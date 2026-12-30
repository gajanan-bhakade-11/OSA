import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Youtube, Facebook, MessageCircle } from "lucide-react";
import { OctopusScienceLogo } from "./Logo";
import { siteConfig, getWhatsAppUrl } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer className="bg-[#101114] border-t border-[#303136] text-[#A5A7AE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <OctopusScienceLogo fullLockup />
            <p className="text-sm leading-relaxed text-[#A5A7AE] max-w-sm">
              Dedicated coaching for Class 11 &amp; 12 Science, MHT-CET, JEE Main &amp; Advanced,
              and NEET aspirants—built on conceptual clarity, structured assessments, and personal
              mentorship.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@osa_washim)"
                title="Instagram (@osa_washim)"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222222] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube (@octopusscienceacademywashi5408)"
                title="YouTube (@octopusscienceacademywashi5408)"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222222] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials[2].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook (Octopus Science Academy Washim)"
                title="Facebook (Octopus Science Academy Washim)"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222222] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#222222] border border-[#303136] text-[#FF7043] hover:bg-[#292929] hover:border-[#FF7043] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Courses", href: "#courses" },
                { label: "Results", href: "#results" },
                { label: "Faculty", href: "#faculty" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#FF7043] transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#courses" className="hover:text-[#FF7043] transition-colors">
                  MHT-CET
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#FF7043] transition-colors">
                  JEE Main &amp; Advanced
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#FF7043] transition-colors">
                  NEET
                </a>
              </li>
              <li>
                <a href="#enquiry" className="text-[#FF7043] hover:text-[#FF5722] transition-colors">
                  Admission Enquiry →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#FF7043] mt-0.5 shrink-0" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-white transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#FF7043] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#FF7043] mt-0.5 shrink-0" />
                <span>
                  {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#303136] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#777B84]">
          <p>© 2026 Octopus Science Academy. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
