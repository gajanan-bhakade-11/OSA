"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface FadeInUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function FadeInUp({ children, delay = 0, className = "" }: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <FadeInUp className={`space-y-4 ${isCenter ? "text-center mx-auto max-w-3xl" : "max-w-2xl"}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#303136] bg-[#222222] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7043]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF7043]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#A5A7AE] leading-relaxed">{description}</p>
      )}
    </FadeInUp>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF7043] to-[#FF5722] origin-left z-[60]"
    />
  );
}

/**
 * Minimal, sophisticated molecular lattice pattern for background layering.
 */
export function ScientificBackdrop({ variant = "default" }: { variant?: "default" | "subtle" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`absolute inset-0 scientific-dots ${
          variant === "default" ? "opacity-80" : "opacity-45"
        }`}
      />
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute -right-24 top-12 h-[420px] w-[420px] opacity-[0.045]"
      >
        <polygon
          points="200,40 310,104 310,232 200,296 90,232 90,104"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
        <polygon
          points="200,82 276,126 276,210 200,254 124,210 124,126"
          stroke="#FF7043"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="200" cy="40" r="4" fill="#FF7043" />
        <circle cx="310" cy="104" r="3" fill="#FFFFFF" />
        <circle cx="90" cy="232" r="3" fill="#FFFFFF" />
        <line x1="310" y1="104" x2="380" y2="64" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="90" y1="232" x2="24" y2="270" stroke="#FFFFFF" strokeWidth="1" />
      </svg>
    </div>
  );
}
