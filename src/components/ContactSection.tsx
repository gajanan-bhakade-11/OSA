"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/siteConfig";
import { SectionHeader, FadeInUp } from "./MotionPrimitives";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#101114] to-[#161719] border-t border-[#303136]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          eyebrow="Visit or Reach Out"
          title="Let's Build Your Academic Future Together."
          description="Connect with our team in Washim for admission guidance, batch timings, and campus visits."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <FadeInUp className="lg:col-span-5 rounded-3xl bg-[#222222] border border-[#303136] p-7 sm:p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                    Institute Address
                  </h3>
                  <p className="text-sm text-[#A5A7AE] mt-1 leading-relaxed">
                    {siteConfig.contact.addressLine1}
                    <br />
                    {siteConfig.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                    Contact Number
                  </h3>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="text-sm text-[#A5A7AE] hover:text-white mt-1 inline-block transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                    Email Address
                  </h3>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-sm text-[#A5A7AE] hover:text-white mt-1 inline-block break-all transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#A5A7AE]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                    Opening Hours
                  </h3>
                  <div className="mt-1 space-y-1 text-sm text-[#A5A7AE]">
                    {siteConfig.contact.openingHours.map((slot) => (
                      <p key={slot.days}>
                        <span className="text-white font-medium">{slot.days}:</span> {slot.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Prominent WhatsApp CTA */}
            <div className="pt-4 border-t border-[#303136] space-y-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#FF7043] hover:bg-[#FF5722] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(255,112,67,0.22)] transition-all"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp for Admissions</span>
              </a>

              <a
                href={siteConfig.contact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#161719] border border-[#303136] hover:border-[#FF7043]/50 px-5 py-3 text-xs font-semibold text-[#A5A7AE] hover:text-white transition-colors"
              >
                <span>Open Washim Location in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#777B84]">
                  Follow Us
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={siteConfig.socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram (@osa_washim)"
                    title="Instagram (@osa_washim)"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#161719] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.socials[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube (@octopusscienceacademywashi5408)"
                    title="YouTube (@octopusscienceacademywashi5408)"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#161719] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.socials[2].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook (Octopus Science Academy Washim)"
                    title="Facebook (Octopus Science Academy Washim)"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#161719] border border-[#303136] text-[#A5A7AE] hover:text-white hover:border-[#FF7043] transition-colors"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* Embedded Google Map */}
          <FadeInUp
            delay={0.1}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#303136] bg-[#222222] min-h-[380px] lg:min-h-[460px] relative"
          >
            <iframe
              title="Octopus Science Academy Washim Location Map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                siteConfig.contact.mapQuery
              )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full min-h-[380px] lg:min-h-[460px] border-0 grayscale-[25%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
