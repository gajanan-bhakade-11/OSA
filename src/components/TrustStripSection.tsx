"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Award, Trophy, GraduationCap } from "lucide-react";
import { trustStats, TrustStat } from "@/data/academyData";

const statIcons = [Users, Award, Trophy, GraduationCap];

function AnimatedStatValue({ stat }: { stat: TrustStat }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    if (!inView || stat.verifiedValue === null) return;

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();
    const target = stat.verifiedValue;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, stat.verifiedValue]);

  return (
    <div ref={ref} className="space-y-1">
      {stat.verifiedValue !== null ? (
        <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {displayNumber.toLocaleString("en-IN")}
          <span className="text-[#FF7043]">{stat.suffix}</span>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0.4, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-baseline gap-2"
        >
          <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            --{stat.suffix}
          </span>
          <span className="rounded-full bg-[#292929] border border-[#303136] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FF7043]">
            {stat.placeholderDisplay}
          </span>
        </motion.div>
      )}
    </div>
  );
}

export function TrustStripSection() {
  return (
    <section
      aria-label="Academy statistics"
      className="relative z-10 py-10 sm:py-12 bg-[#161719] border-y border-[#303136]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trustStats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="osa-card rounded-2xl p-6 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2.5">
                    <AnimatedStatValue stat={stat} />
                    <p className="text-sm font-semibold text-white">{stat.label}</p>
                    <p className="text-xs text-[#777B84]">{stat.note}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] border border-[#303136] text-[#FF7043]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
