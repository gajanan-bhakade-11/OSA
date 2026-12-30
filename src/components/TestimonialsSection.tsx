"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { testimonialsData } from "@/data/academyData";
import { SectionHeader } from "./MotionPrimitives";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () =>
    setCurrentIndex((i) => (i - 1 + testimonialsData.length) % testimonialsData.length);
  const next = () => setCurrentIndex((i) => (i + 1) % testimonialsData.length);

  const current = testimonialsData[currentIndex];

  return (
    <section className="relative py-20 sm:py-28 bg-[#101114]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Student Voices"
          title="What Our Students Say."
          description="Authentic student and parent perspectives. (Placeholder entries displayed until verified student testimonials are added.)"
        />

        <div className="relative rounded-3xl bg-[#222222] border border-[#303136] p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <Quote className="h-10 w-10 text-[#FF7043]/45 mb-6" aria-hidden="true" />

          <div className="min-h-[190px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <p className="font-display text-xl sm:text-2xl text-white leading-relaxed font-medium">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#303136]">
                  <div className="flex items-center gap-4">
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border border-[#303136] bg-[#161719] shrink-0">
                      {current.photoSrc ? (
                        <Image
                          src={current.photoSrc}
                          alt={current.studentName}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#777B84]">
                          <User className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-base font-bold text-white">
                          {current.studentName}
                        </h3>
                        {current.isPlaceholder && (
                          <span className="rounded-full bg-[#292929] border border-[#303136] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#A5A7AE]">
                            Placeholder
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#A5A7AE]">
                        <span className="text-[#FF7043] font-medium">{current.category}</span> •{" "}
                        {current.academicYear}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Navigation Controls */}
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {testimonialsData.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-[#FF7043]"
                      : "w-2.5 bg-[#303136] hover:bg-[#777B84]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161719] border border-[#303136] text-white hover:border-[#FF7043] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161719] border border-[#303136] text-white hover:border-[#FF7043] transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
