"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, FlaskConical } from "lucide-react";
import { campusGalleryData, CampusMedia } from "@/data/academyData";
import { SectionHeader } from "./MotionPrimitives";

export function CampusGallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photoItems = campusGalleryData.filter((item) => item.isPhotoAvailable && item.src);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photoItems.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photoItems.length) % photoItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, photoItems.length]);

  const openItem = (item: CampusMedia) => {
    if (!item.isPhotoAvailable || !item.src) return;
    const idx = photoItems.findIndex((p) => p.id === item.id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <section
      id="facilities"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#101114] via-[#161719] to-[#101114] border-y border-[#303136]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          eyebrow="Campus & Facilities"
          title="An Environment Designed for Better Learning."
          description="Explore our classrooms, quiet study zones, seminars, and dedicated academic spaces. Click any photograph to inspect in full view."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {campusGalleryData.map((item, idx) => {
            const spanClass =
              item.layout === "wide" ? "md:col-span-2 lg:col-span-2" : "col-span-1";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`${spanClass} group relative rounded-3xl overflow-hidden border border-[#303136] hover:border-[#FF7043]/50 bg-[#222222] min-h-[260px] sm:min-h-[300px] transition-colors ${
                  item.isPhotoAvailable ? "cursor-pointer" : ""
                }`}
                onClick={() => openItem(item)}
              >
                {item.isPhotoAvailable && item.src ? (
                  <>
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/92 via-[#101114]/30 to-transparent" />
                    <button
                      type="button"
                      aria-label={`Open ${item.title} in lightbox`}
                      className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#161719]/85 backdrop-blur-md border border-[#303136] text-white opacity-90 group-hover:opacity-100 group-hover:border-[#FF7043] transition-all"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#161719] to-[#222222]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#292929] border border-[#303136] text-[#FF7043] mb-3">
                      <FlaskConical className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#292929] border border-[#303136] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#A5A7AE] mb-2">
                      Campus Photo Slot
                    </span>
                  </div>
                )}

                <div className="absolute bottom-5 left-5 right-5 z-10 space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF7043]">
                    {item.category}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A5A7AE] line-clamp-2">{item.caption}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && photoItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Campus photo viewer"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#222222] border border-[#303136] hover:border-[#FF7043] text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + photoItems.length) % photoItems.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#222222] border border-[#303136] hover:border-[#FF7043] text-white transition-colors z-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={photoItems[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full space-y-4"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#303136] bg-[#161719]">
                <Image
                  src={photoItems[lightboxIndex].src!}
                  alt={photoItems[lightboxIndex].title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white px-1">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#FF7043] font-semibold">
                    {photoItems[lightboxIndex].category}
                  </p>
                  <h4 className="font-display text-lg font-bold">
                    {photoItems[lightboxIndex].title}
                  </h4>
                  <p className="text-sm text-[#A5A7AE]">{photoItems[lightboxIndex].caption}</p>
                </div>
                <span className="text-xs text-[#777B84] shrink-0">
                  {lightboxIndex + 1} / {photoItems.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % photoItems.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#222222] border border-[#303136] hover:border-[#FF7043] text-white transition-colors z-10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
