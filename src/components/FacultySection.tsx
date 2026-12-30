"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookMarked, Clock, Award, UserSquare2 } from "lucide-react";
import { facultyData } from "@/data/academyData";
import { SectionHeader } from "./MotionPrimitives";

export function FacultySection() {
  return (
    <section
      id="faculty"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#101114] via-[#161719] to-[#101114] border-y border-[#303136]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          eyebrow="Academic Mentors"
          title="Learn From Educators Who Inspire Excellence."
          description="Dedicated subject specialists committed to conceptual clarity and personal student mentorship. (Editable placeholders shown until verified faculty profiles are added.)"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facultyData.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="osa-card group rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1.5"
            >
              {/* Faculty Photo / Clean Editorial Placeholder */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#161719] to-[#292929] overflow-hidden border-b border-[#303136]">
                {member.photoSrc ? (
                  <Image
                    src={member.photoSrc}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#222222] border border-[#303136] text-[#FF7043] mb-3 group-hover:border-[#FF7043]/50 transition-colors">
                      <UserSquare2 className="h-8 w-8" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                      {member.roleLabel}
                    </span>
                    <span className="text-[11px] text-[#777B84] mt-1">
                      Photo Placeholder — Upload Portrait
                    </span>
                  </div>
                )}

                {member.isPlaceholder && (
                  <span className="absolute top-3 right-3 rounded-full bg-[#101114]/90 backdrop-blur-md border border-[#303136] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A5A7AE]">
                    Editable Profile
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7043]">
                    <BookMarked className="h-3.5 w-3.5" />
                    <span>{member.subject}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{member.name}</h3>
                  <p className="text-sm text-[#A5A7AE] leading-relaxed">{member.bio}</p>
                </div>

                <div className="pt-4 border-t border-[#303136] space-y-2 text-xs text-[#A5A7AE]">
                  <div className="flex items-center gap-2">
                    <Award className="h-3.5 w-3.5 text-[#FF7043] shrink-0" />
                    <span>{member.qualifications}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#777B84] shrink-0" />
                    <span>{member.experience}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
