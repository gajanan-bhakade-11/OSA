"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqData } from "@/data/academyData";
import { SectionHeader } from "./MotionPrimitives";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqData[0]?.id ?? null);

  return (
    <section className="relative py-20 sm:py-28 bg-[#101114]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          description="Clear answers for students and parents exploring Octopus Science Academy programs."
        />

        <div className="space-y-3.5">
          {faqData.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "bg-[#222222] border-[#FF7043]/45"
                    : "bg-[#161719] border-[#303136] hover:bg-[#222222]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "bg-[#FF7043] border-[#FF7043] text-white"
                        : "bg-[#222222] border-[#303136] text-[#A5A7AE]"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
