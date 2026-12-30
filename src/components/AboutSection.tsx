"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Eye, CheckCircle2, Sparkles } from "lucide-react";
import { aboutHighlights } from "@/data/academyData";
import { FadeInUp } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#161719] via-[#101114] to-[#101114] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-[#FF7043]/[0.045] blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Visual Column */}
          <FadeInUp className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#303136] bg-[#222222] aspect-[4/5] shadow-[0_25px_70px_rgba(0,0,0,0.55)]">
              <Image
                src="/images/campus-seminar.jpg"
                alt="Academic orientation and classroom session at Octopus Science Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-[#101114]/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#222222]/90 border border-[#303136] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FF7043]">
                  <Sparkles className="h-3 w-3" /> Academic Mentorship
                </span>
                <p className="font-display text-lg font-semibold text-white">
                  Disciplined Preparation. Conceptual Mastery.
                </p>
              </div>
            </div>

            {/* Small floating experience card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-2xl bg-[#292929]/95 backdrop-blur-xl border border-[#303136] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] w-full sm:max-w-[270px]"
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#FF7043] font-semibold">
                Proven Academic Legacy
              </p>
              <p className="font-display text-xl font-bold text-white mt-1">
                10+ Years of Excellence
              </p>
              <p className="text-xs text-[#A5A7AE] mt-1 leading-relaxed">
                5,000+ students mentored &amp; 1,000+ successful selections with 10+ expert faculty.
              </p>
            </motion.div>
          </FadeInUp>

          {/* Right Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <FadeInUp className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#303136] bg-[#222222] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7043]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF7043]" />
                About Octopus Science Academy
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.15]">
                Building Strong Foundations.{" "}
                <span className="gradient-text-orange">Creating Bright Futures.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#A5A7AE] leading-relaxed">
                At Octopus Science Academy, we believe that every student has the potential to
                achieve extraordinary academic success. Our focus is on conceptual clarity,
                personalized guidance, disciplined preparation, and continuous academic improvement.
              </p>
            </FadeInUp>

            {/* Key Academy Figures in About */}
            <FadeInUp delay={0.06} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { value: "5,000+", label: "Students Mentored" },
                { value: "10+", label: "Years of Teaching Experience" },
                { value: "1,000+", label: "Successful Selections" },
                { value: "10+", label: "Expert Faculty" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#222222] border border-[#303136] px-4 py-3.5 hover:border-[#FF7043]/45 transition-colors"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#FF7043]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#A5A7AE] mt-0.5 leading-snug">{stat.label}</p>
                </div>
              ))}
            </FadeInUp>

            {/* Mission & Vision */}
            <FadeInUp delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="osa-card rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                    <Target className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">Our Mission</h3>
                </div>
                <p className="text-sm text-[#A5A7AE] leading-relaxed">
                  To empower Class 11 and 12 Science students with crystal-clear fundamentals,
                  analytical problem-solving habits, and consistent exam readiness.
                </p>
              </div>

              <div className="osa-card rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                    <Eye className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">Our Vision</h3>
                </div>
                <p className="text-sm text-[#A5A7AE] leading-relaxed">
                  To be a trusted beacon of science education where dedicated mentorship transforms
                  student ambition into sustainable academic excellence.
                </p>
              </div>
            </FadeInUp>

            {/* Why Choose Us Highlights */}
            <FadeInUp delay={0.18} className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-white">Why Choose Us?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {aboutHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2.5 rounded-xl bg-[#222222] border border-[#303136] px-3.5 py-3 text-sm font-medium text-white/95 hover:bg-[#292929] hover:border-[#FF7043]/40 transition-all"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#FF7043] shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </FadeInUp>
          </div>
        </div>
      </div>
    </section>
  );
}
