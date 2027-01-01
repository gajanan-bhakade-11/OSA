"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, X, BookOpen, Clock, Users } from "lucide-react";
import { coursesData, CourseItem } from "@/data/academyData";
import { SectionHeader, ScientificBackdrop } from "./MotionPrimitives";

interface CoursesSectionProps {
  onSelectCourseForEnquiry: (courseId: CourseItem["id"]) => void;
}

function CourseIllustration({ id }: { id: CourseItem["id"] }) {
  if (id === "MHT-CET") {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="112" height="56" rx="14" fill="#161719" stroke="#303136" />
        <path
          d="M16 46C28 46 30 22 44 22C58 22 60 50 74 50C88 50 90 26 104 26"
          stroke="#FF7043"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="44" cy="22" r="3.5" fill="#FFFFFF" />
        <circle cx="74" cy="50" r="3.5" fill="#FF7043" />
      </svg>
    );
  }
  if (id === "JEE") {
    return (
      <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="112" height="56" rx="14" fill="#161719" stroke="#303136" />
        <ellipse cx="60" cy="36" rx="36" ry="14" transform="rotate(-20 60 36)" stroke="#A5A7AE" strokeWidth="1.8" />
        <ellipse cx="60" cy="36" rx="36" ry="14" transform="rotate(20 60 36)" stroke="#FF7043" strokeWidth="2" />
        <circle cx="60" cy="36" r="4.5" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="h-16 w-28" fill="none" aria-hidden="true">
      <rect x="4" y="8" width="112" height="56" rx="14" fill="#161719" stroke="#303136" />
      <path
        d="M20 24C34 24 38 48 52 48C66 48 70 24 84 24C94 24 98 34 102 36"
        stroke="#FF7043"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M20 48C34 48 38 24 52 24C66 24 70 48 84 48C94 48 98 38 102 36"
        stroke="#A5A7AE"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line x1="36" y1="28" x2="36" y2="44" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" />
      <line x1="68" y1="28" x2="68" y2="44" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" />
    </svg>
  );
}

export function CoursesSection({ onSelectCourseForEnquiry }: CoursesSectionProps) {
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  useEffect(() => {
    if (!activeCourse) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCourse(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCourse]);

  const handleEnquireFromModal = (courseId: CourseItem["id"]) => {
    setActiveCourse(null);
    onSelectCourseForEnquiry(courseId);
    window.setTimeout(() => {
      const el = document.getElementById("enquiry");
      if (el) {
        const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 120);
  };

  return (
    <section
      id="courses"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#101114] via-[#161719] to-[#101114] border-y border-[#303136] overflow-hidden"
    >
      <ScientificBackdrop variant="subtle" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-24 h-72 w-[520px] rounded-full bg-[#FF7043]/[0.05] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          eyebrow="Academic Programs"
          title="Focused Courses Built for Competitive Excellence"
          description="Choose a structured learning track tailored for MHT-CET, JEE Main & Advanced, or NEET with integrated Board mastery."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {coursesData.map((course, idx) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="osa-card group rounded-3xl p-7 sm:p-8 flex flex-col justify-between hover:-translate-y-2"
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <CourseIllustration id={course.id} />
                  <span className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider border bg-[#292929] border-[#303136] text-[#FF7043]">
                    {course.id}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#777B84] uppercase tracking-wider">
                    {course.badge}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white">{course.title}</h3>
                  <p className="text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#303136]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A5A7AE] mb-3">
                    Program Coverage
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-white/95">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#292929] border border-[#303136] text-[#FF7043]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => setActiveCourse(course)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF7043] hover:bg-[#FF5722] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,112,67,0.2)] transition-all duration-300"
                >
                  <span>{course.ctaLabel.replace(" →", "")}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Course Detail Modal */}
      <AnimatePresence>
        {activeCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setActiveCourse(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#222222] border border-[#303136] p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                aria-label="Close course details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#292929] border border-[#303136] hover:border-[#FF7043] text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-2 pr-10">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7043]">
                  {activeCourse.badge}
                </span>
                <h3 id="course-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {activeCourse.title}
                </h3>
                <p className="text-sm text-[#A5A7AE]">{activeCourse.subtitle}</p>
              </div>

              <p className="text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
                {activeCourse.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#161719] border border-[#303136] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF7043]">
                    <Users className="h-3.5 w-3.5" /> Ideal For
                  </div>
                  <p className="text-sm text-white/95">{activeCourse.targetAudience}</p>
                </div>
                <div className="rounded-2xl bg-[#161719] border border-[#303136] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF7043]">
                    <Clock className="h-3.5 w-3.5" /> Learning Rhythm
                  </div>
                  <p className="text-sm text-white/95">{activeCourse.scheduleSummary}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <BookOpen className="h-4 w-4 text-[#FF7043]" /> Key Academic Highlights
                </div>
                <ul className="space-y-2.5">
                  {activeCourse.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#A5A7AE]">
                      <Check className="h-4 w-4 text-[#FF7043] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleEnquireFromModal(activeCourse.id)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF7043] hover:bg-[#FF5722] px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Enquire for {activeCourse.id}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCourse(null)}
                  className="rounded-2xl border border-[#303136] bg-[#161719] hover:bg-[#292929] px-6 py-3.5 text-sm font-medium text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
