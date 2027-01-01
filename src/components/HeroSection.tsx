"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, CheckCircle2, Atom, Sparkles, Compass } from "lucide-react";
import { ScientificBackdrop } from "./MotionPrimitives";
import { HeroAtomicBackground } from "./hero/HeroAtomicBackground";

const trustIndicators = [
  "MHT-CET Preparation",
  "JEE Preparation",
  "NEET Preparation",
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-gradient-to-b from-[#101114] via-[#101114] to-[#161719] pt-24 pb-14 sm:pt-32 sm:pb-24"
    >
      {/* Minimal scientific dots & subtle molecular geometry */}
      <ScientificBackdrop variant="subtle" />

      {/* Interactive 3D Atomic Orbital Visualization */}
      <HeroAtomicBackground />

      {/* Extremely subtle ambient orange radial glows for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#FF7043]/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[8%] h-[420px] w-[420px] rounded-full bg-[#FF7043]/[0.06] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#303136] bg-[#222222]/90 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#A5A7AE] uppercase backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF7043]" />
              <span>EXCELLENCE • KNOWLEDGE • SUCCESS</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-[1.9rem] min-[390px]:text-[2.2rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem] font-bold tracking-tight leading-[1.08] text-white"
            >
              YOUR AMBITION.
              <br />
              OUR GUIDANCE.
              <br />
              <span className="gradient-text-orange">YOUR SUCCESS.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg text-[#A5A7AE] leading-relaxed max-w-xl"
            >
              Unlock your academic potential with expert guidance, structured learning, and focused
              preparation for MHT-CET, JEE and NEET at Octopus Science Academy.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <a
                href="#courses"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF7043] hover:bg-[#FF5722] px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_rgba(255,112,67,0.25)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Explore Our Courses</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#303136] bg-[#222222] hover:bg-[#292929] hover:border-[#FF7043]/50 px-7 py-4 text-sm sm:text-base font-semibold text-white transition-all duration-300"
              >
                <MessageSquare className="h-4 w-4 text-[#FF7043]" />
                <span>Talk to Our Experts</span>
              </a>
            </motion.div>

            {/* Three Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#303136]"
            >
              {trustIndicators.map((item) => (
                <div key={item} className="inline-flex items-center gap-2 text-sm text-[#A5A7AE]">
                  <CheckCircle2 className="h-4 w-4 text-[#FF7043] shrink-0" />
                  <span className="font-medium text-white/95">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side Asymmetric Visual Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* 1. Large Featured Classroom / Learning Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="relative rounded-3xl overflow-hidden border border-[#303136] bg-[#222222] shadow-[0_30px_80px_rgba(0,0,0,0.65)] aspect-[4/3] sm:ml-6"
              >
                <Image
                  src="/images/about-academy.jpg"
                  alt="Students learning science concepts with a mentor at Octopus Science Academy"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-[#101114]/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4">
                  <div className="rounded-2xl bg-[#161719]/90 backdrop-blur-md border border-[#303136] px-4 py-3">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#FF7043] font-semibold">
                      Class 11 &amp; 12 Science
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      Concept Clarity &amp; Mentorship
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* 2. Floating Card: MHT-CET | JEE | NEET */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="hidden sm:flex items-center gap-3 rounded-2xl bg-[#222222]/95 backdrop-blur-xl border border-[#303136] px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.55)] absolute -top-5 left-0 z-20"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#292929] border border-[#303136]">
                  <Atom className="h-4 w-4 text-[#FF7043]" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.14em] text-white">
                    MHT-CET | JEE | NEET
                  </p>
                  <p className="text-[11px] text-[#A5A7AE]">Focused Entrance Tracks</p>
                </div>
              </motion.div>

              {/* 3. Secondary Image: Teacher Explaining Physics */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.34 }}
                className="relative sm:absolute sm:-bottom-10 sm:-left-4 z-20 mt-4 sm:mt-0 w-full sm:w-[56%] rounded-2xl overflow-hidden border border-[#303136] bg-[#222222] shadow-[0_24px_60px_rgba(0,0,0,0.75)] aspect-[16/11]"
              >
                <Image
                  src="/images/hero-teacher.jpg"
                  alt="Educator explaining Physics electromagnetic concepts on a digital smartboard"
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="rounded-lg bg-[#161719]/90 backdrop-blur-md border border-[#303136] px-2.5 py-1 text-[11px] font-medium text-white">
                    Interactive Concept Lectures
                  </span>
                </div>
              </motion.div>

              {/* 4. Floating Academic Achievement Card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="mt-4 sm:mt-0 sm:absolute sm:top-10 sm:-right-4 z-20 rounded-2xl bg-[#292929]/95 backdrop-blur-xl border border-[#FF7043]/35 px-4 py-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.6)] w-full sm:max-w-[230px]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF7043]" />
                  <p className="text-xs font-semibold text-white">Structured Assessments</p>
                </div>
                <p className="text-[11px] text-[#A5A7AE] mt-1.5 leading-relaxed">
                  Regular mock tests, PYQ drills &amp; individual doubt resolution.
                </p>
              </motion.div>

              {/* 5. Small Premium Statistics Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42 }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-2 z-20 rounded-2xl bg-[#222222]/95 backdrop-blur-xl border border-[#303136] px-4 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.55)] flex items-center gap-3 w-full sm:w-auto"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#292929] border border-[#303136]">
                  <Compass className="h-4 w-4 text-[#FF7043]" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">PCM &amp; PCB Tracks</p>
                  <p className="text-[11px] text-[#A5A7AE]">Board + Entrance Integrated</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
