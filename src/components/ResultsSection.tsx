"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Sparkles, Calendar, UserCheck } from "lucide-react";
import { studentResultsData } from "@/data/academyData";
import { SectionHeader } from "./MotionPrimitives";

const filterCategories = ["All", "MHT-CET", "JEE", "NEET"] as const;
type FilterCategory = (typeof filterCategories)[number];

export function ResultsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>("All");

  const filteredResults =
    selectedFilter === "All"
      ? studentResultsData
      : studentResultsData.filter((item) => item.category === selectedFilter);

  return (
    <section id="results" className="relative py-20 sm:py-28 bg-[#101114]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Student Achievements"
          title="Every Achievement Tells a Story."
          description="Celebrating consistent effort and disciplined preparation. (Verified student names, scores, and ranks are shown as editable placeholders until official records are provided.)"
        />

        {/* Featured Achievement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#161719] via-[#222222] to-[#161719] border border-[#303136] p-6 sm:p-8 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FF7043]/[0.07] blur-3xl"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#292929] border border-[#303136] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF7043]">
                <Sparkles className="h-3.5 w-3.5" /> Featured Achievement Showcase (Editable)
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Verified Topper &amp; Merit Highlights
              </h3>
              <p className="text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
                This featured banner is reserved for Octopus Science Academy&apos;s verified
                MHT-CET, JEE, and NEET achievers. Update{" "}
                <code className="text-white bg-[#101114] border border-[#303136] px-1.5 py-0.5 rounded">
                  src/data/academyData.ts
                </code>{" "}
                with confirmed academic year results and student photographs.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-4 shrink-0">
              <div className="rounded-2xl bg-[#161719] border border-[#303136] px-5 py-4 min-w-[160px]">
                <p className="text-[11px] uppercase tracking-wider text-[#FF7043] font-semibold">
                  MHT-CET / JEE / NEET
                </p>
                <p className="font-display text-lg font-bold text-white mt-1">[Verified Score]</p>
                <p className="text-xs text-[#777B84] mt-0.5">Placeholder Banner</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {filterCategories.map((category) => {
            const active = selectedFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedFilter(category)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#A5A7AE] bg-[#222222] border border-[#303136] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="resultFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#FF7043]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Achievement Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredResults.map((result) => (
              <motion.article
                layout
                key={result.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="osa-card rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#161719] border-b border-[#303136]">
                  {result.photoSrc ? (
                    <Image
                      src={result.photoSrc}
                      alt={result.studentName}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#777B84]">
                      <UserCheck className="h-10 w-10" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-[#FF7043] px-3 py-1 text-[11px] font-bold text-white">
                      {result.category}
                    </span>
                  </div>
                  {result.isPlaceholder && (
                    <span className="absolute top-3 right-3 rounded-full bg-[#101114]/90 border border-[#303136] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A5A7AE]">
                      Placeholder
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-semibold text-[#FF9B7B]">
                    <Award className="h-3.5 w-3.5 shrink-0 text-[#FF7043]" />
                    <span className="truncate">{result.achievement}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="font-display text-base font-bold text-white">
                      {result.studentName}
                    </h3>
                    <p className="text-sm text-[#A5A7AE] leading-relaxed">{result.story}</p>
                  </div>
                  <div className="pt-3 border-t border-[#303136] flex items-center gap-2 text-xs text-[#777B84]">
                    <Calendar className="h-3.5 w-3.5 text-[#FF7043]" />
                    <span>{result.academicYear}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
