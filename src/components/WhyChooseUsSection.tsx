"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Atom,
  UserCheck,
  ClipboardCheck,
  MessageSquareCode,
  CalendarCheck2,
} from "lucide-react";
import { whyChooseUsData, WhyChooseItem } from "@/data/academyData";
import { SectionHeader } from "./MotionPrimitives";

const iconMap: Record<WhyChooseItem["iconName"], React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Atom,
  UserCheck,
  ClipboardCheck,
  MessageSquareCode,
  CalendarCheck2,
};

export function WhyChooseUsSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#101114]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          eyebrow="The OSA Advantage"
          title="More Than Coaching. A Pathway to Excellence."
          description="Every element of our academic ecosystem is designed to strengthen conceptual thinking and build calm exam confidence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUsData.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="osa-card group rounded-3xl p-7 space-y-4 hover:-translate-y-1.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#292929] border border-[#303136] text-[#FF7043] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#A5A7AE] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
